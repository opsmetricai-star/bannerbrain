import { NextResponse } from "next/server";
import { plans } from "@/lib/plans";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

/** Pricing buttons land here: new visitors create an account first, signed-in users go straight to Stripe. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("plan");
  const plan = id === "starter" || id === "plus" || id === "pro" ? plans[id] : null;
  if (!plan) return NextResponse.redirect(new URL("/pricing", url.origin));
  const signup = new URL(`/signup?next=${encodeURIComponent(`/checkout?plan=${plan.id}`)}`, url.origin);
  if (!configured) return NextResponse.redirect(signup);
  const sb = await serverClient();
  const { data } = await sb.auth.getUser();
  if (!data.user) return NextResponse.redirect(signup);
  await sb.rpc("accept_invite");
  const [org, usage] = await Promise.all([sb.rpc("my_org"), sb.rpc("usage_summary")]);
  if (!org.data || usage.data?.plan !== "free") return NextResponse.redirect(new URL("/app/billing", url.origin));
  return NextResponse.redirect(`${plan.link}?${new URLSearchParams({ client_reference_id: org.data as string, prefilled_email: data.user.email || "" })}`);
}
