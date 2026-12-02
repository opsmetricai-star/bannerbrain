import { notFound } from "next/navigation";
import { Report } from "@/components/Report";
import { Logo } from "@/components/site/Logo";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

export const metadata = { title: "Shared report", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!configured || !/^[0-9a-f-]{36}$/i.test(token)) notFound();
  const { data } = await (await serverClient()).rpc("shared_report", { p_token: token });
  if (!data) notFound();
  return (<div className="mx-auto max-w-5xl p-4 py-10"><Logo /><h1 className="mb-6 mt-8 text-3xl">{data.name}</h1><Report rows={data.rows} /></div>);
}
