import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { SUPABASE_ANON, SUPABASE_URL } from "./env";

export async function serverClient() {
  const jar = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => { try { list.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* read-only in server components */ } },
    },
  });
}

/** Bypasses RLS. Only for the verified Stripe webhook. */
export function adminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return key && SUPABASE_URL ? createClient(SUPABASE_URL, key, { auth: { persistSession: false } }) : null;
}
