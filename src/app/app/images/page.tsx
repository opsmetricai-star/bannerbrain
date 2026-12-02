import { notFound } from "next/navigation";
import { Suspense } from "react";
import { imageGeneration } from "@/lib/features";
import { ImageTool } from "@/components/app/ImageTool";
export default function Page() { if (!imageGeneration) notFound(); return <Suspense><ImageTool initial="image" title="AI Images" text="Original visuals from a prompt." /></Suspense>; }
