import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configured, SUPABASE_ANON, SUPABASE_URL } from "@/lib/supabase/env";

export async function middleware(req: NextRequest) {
  const toLogin = () => {
    const url = new URL("/login", req.url);
    url.searchParams.set("next", req.nextUrl.pathname + req.nextUrl.search);
    return NextResponse.redirect(url);
  };
  const isForm = ["/login", "/signup"].includes(req.nextUrl.pathname);
  if (!configured) return isForm ? NextResponse.next() : toLogin();
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(SUPABASE_URL, SUPABASE_ANON, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await sb.auth.getUser();
  if (!isForm) return data.user ? res : toLogin();
  if (!data.user) return res;
  const next = req.nextUrl.searchParams.get("next");
  return NextResponse.redirect(new URL(next && /^\/(?![\/\\])/.test(next) ? next : "/app", req.url));
}

export const config = { matcher: ["/app/:path*", "/login", "/signup"] };
