import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

/** Email links that carry a token hash work on any device, not only the browser that signed up. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const token_hash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const next = url.searchParams.get("next") || (type === "recovery" ? "/reset-password" : "/app");
  if (configured && token_hash && type) {
    const { error } = await (await serverClient()).auth.verifyOtp({ type, token_hash });
    if (!error) return NextResponse.redirect(new URL(/^\/(?![\/\\])/.test(next) ? next : "/app", url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}
