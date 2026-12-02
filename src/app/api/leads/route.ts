import { NextResponse } from "next/server";
import { z } from "zod";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

const lead = z.object({ kind: z.enum(["contact", "sales", "affiliate", "agency", "roi"]), name: z.string().trim().min(1).max(100), email: z.string().trim().email().max(200), company: z.string().trim().max(150).default(""), message: z.string().trim().min(1).max(3000), website: z.string().max(0).optional() });

export async function POST(req: Request) {
  const parsed = lead.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  if (!configured) return NextResponse.json({ error: "The form is not connected to a database yet, so nothing was sent." }, { status: 503 });
  const { website: _trap, ...row } = parsed.data;
  const { error } = await (await serverClient()).from("leads").insert(row);
  if (error) return NextResponse.json({ error: "We could not save your message." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
