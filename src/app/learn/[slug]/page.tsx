import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonShell } from "@/components/sections/LessonShell";
import { lesson } from "@/lib/dashboard";
import { getCurrentStudent } from "@/lib/student-auth";

export const metadata: Metadata = { title: lesson.title };
export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== lesson.slug) notFound();

  const student = await getCurrentStudent();
  return <LessonShell initials={student?.initials} />;
}
