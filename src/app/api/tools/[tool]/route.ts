import { NextResponse } from "next/server";
import { z } from "zod";
import { UserError } from "@/lib/safe-fetch";
import { configured, NOT_CONFIGURED } from "@/lib/supabase/env";
import { serverClient } from "@/lib/supabase/server";
import { tools, type Brand, type ToolName } from "@/lib/tools";

export const runtime = "nodejs";
export const maxDuration = 60;

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ tool: string }> }) {
  const name = (await params).tool;
  if (!Object.hasOwn(tools, name)) return fail("Unknown tool.", 404);
  if (!configured) return fail(NOT_CONFIGURED, 503);
  const sb = await serverClient();
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return fail("Please sign in.", 401);

  const body = await req.json().catch(() => null);
  const tool = tools[name as ToolName];
  const input = tool.schema.safeParse(body);
  if (!input.success) return fail(input.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));

  const brandId = z.string().uuid().safeParse(body?.brandId).data ?? null;
  let brand: Brand = null;
  if (brandId) brand = (await sb.from("brands").select("*").eq("id", brandId).single()).data;

  const quota = await sb.rpc("consume_ai");
  if (quota.error) return fail("Could not check your usage. Has the database migration been run?", 500);
  if (!quota.data) return fail("You have reached today's AI request limit for your plan.", 429);

  try {
    const result = await tool.run(input.data, brand);
    let output = result.output;
    const org = (await sb.rpc("my_org")).data as string;
    if (result.image) {
      const path = `${org}/${crypto.randomUUID()}.${result.image.mimeType.split("/")[1]}`;
      const up = await sb.storage.from("assets").upload(path, Buffer.from(result.image.data, "base64"), { contentType: result.image.mimeType });
      if (up.error) throw new Error(up.error.message);
      await sb.from("assets").insert({ path, name: result.title, kind: "generated" });
      output = { ...output, path };
    }
    const { image: _image, ...stored } = input.data as Record<string, unknown>;
    const saved = await sb.from("creatives").insert({ tool: name, title: result.title, input: stored, output, score: result.score ?? null, brand_id: brand ? brandId : null }).select("id").single();
    if (saved.error) throw new Error(saved.error.message);
    return NextResponse.json({ id: saved.data.id, title: result.title, output });
  } catch (e) {
    if (e instanceof UserError) return fail(e.message, 422);
    console.error(e);
    return fail("Something went wrong while generating. Please try again.", 500);
  }
}
