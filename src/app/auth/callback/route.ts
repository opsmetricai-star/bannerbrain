import { NextResponse } from "next/server";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") || "/app";
  const code = url.searchParams.get("code");
  if (configured && code) {
    const { error } = await (await serverClient()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(/^\/(?![\/\\])/.test(next) ? next : "/app", url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}
