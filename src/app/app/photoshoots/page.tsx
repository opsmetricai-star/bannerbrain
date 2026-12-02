import { notFound } from "next/navigation";
import { Suspense } from "react";
import { imageGeneration } from "@/lib/features";
import { ImageTool } from "@/components/app/ImageTool";
export default function Page() { if (!imageGeneration) notFound(); return <Suspense><ImageTool initial="photoshoot" title="Photoshoots" text="Product and fashion scenes from your own photo." /></Suspense>; }
