import { redirect } from "next/navigation";
import { Shell } from "@/components/app/Shell";
import { configured } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = { title: "Workspace" };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  if (!configured) redirect("/login");
  const sb = await serverClient();
  const { data } = await sb.auth.getUser();
  if (!data.user) redirect("/login");
  await sb.rpc("accept_invite");
  const org = await sb.rpc("my_org");
  if (!org.data) return <p className="p-10">Your workspace could not be loaded. Check that the database migration has been run.</p>;
  return <Shell orgId={org.data as string} email={data.user.email || ""}>{children}</Shell>;
}
