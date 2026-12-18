import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonShell } from "@/components/sections/LessonShell";
import { lesson } from "@/lib/dashboard";

export const metadata: Metadata = { title: lesson.title };

/** Only one lesson is wired up in this starter. Add more to lib/dashboard.ts. */
export function generateStaticParams() {
  return [{ slug: lesson.slug }];
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== lesson.slug) notFound();

  return <LessonShell />;
}
