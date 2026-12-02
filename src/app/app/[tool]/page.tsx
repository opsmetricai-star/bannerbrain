"use client";
import { notFound, useParams } from "next/navigation";
import { Suspense } from "react";
import { FormTool, forms } from "@/components/app/FormTool";

export default function Page() {
  const { tool } = useParams<{ tool: string }>();
  if (!Object.hasOwn(forms, tool)) notFound();
  return <Suspense><FormTool key={tool} tool={tool} /></Suspense>;
}
