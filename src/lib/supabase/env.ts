export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export const configured = Boolean(SUPABASE_URL && SUPABASE_ANON);
export const NOT_CONFIGURED = "Accounts are not available yet: the Supabase project has not been connected.";
