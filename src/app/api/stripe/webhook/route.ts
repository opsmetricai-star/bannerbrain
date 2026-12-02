import { NextResponse } from "next/server";
import { planForAmount, verifySignature } from "@/lib/stripe";
import { adminClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

/** The only code path that activates paid plans. Events: checkout.session.completed, checkout.session.async_payment_succeeded, invoice.paid, customer.subscription.updated, customer.subscription.deleted */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const db = adminClient();
  if (!secret || !db) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const payload = await req.text();
  if (!verifySignature(payload, req.headers.get("stripe-signature") || "", secret)) return NextResponse.json({ error: "Bad signature." }, { status: 400 });
  const event = JSON.parse(payload);
  const o = event.data.object;

  const seen = await db.from("stripe_events").select("id").eq("id", event.id).maybeSingle();
  if (seen.data) return NextResponse.json({ ok: true });

  const must = <T extends { error: unknown }>(r: T) => { if (r.error) throw r.error; return r; };
  try {
    if (["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type) && o.payment_status === "paid") {
      const plan = planForAmount(o.amount_subtotal);
      if (plan && o.client_reference_id) {
        must(await db.from("organizations").update({ plan, subscription_status: "active", period_start: new Date(event.created * 1000).toISOString(), stripe_customer_id: o.customer, stripe_subscription_id: o.subscription }).eq("id", o.client_reference_id));
        must(await db.from("notifications").insert({ org_id: o.client_reference_id, title: "Payment confirmed", body: `Your ${plan} plan is active.` }));
      } else console.warn("Unmatched checkout", event.id);
    } else if (event.type === "invoice.paid" && o.subscription) {
      must(await db.from("organizations").update({ subscription_status: "active" }).eq("stripe_subscription_id", o.subscription));
    } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
      const ended = event.type.endsWith("deleted") || ["canceled", "unpaid", "incomplete_expired"].includes(o.status);
      must(await db.from("organizations").update(ended ? { plan: "free", subscription_status: "canceled" } : { subscription_status: o.status }).eq("stripe_subscription_id", o.id));
    }
    must(await db.from("stripe_events").insert({ id: event.id }));
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Processing failed." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
