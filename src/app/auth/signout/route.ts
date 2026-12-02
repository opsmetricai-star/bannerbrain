import { NextResponse } from "next/server";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  if (configured) await (await serverClient()).auth.signOut();
  return NextResponse.redirect(new URL("/", req.url), 303);
}
