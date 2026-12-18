import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentLoginForm } from "@/components/auth/StudentLoginForm";
import { getCurrentStudent } from "@/lib/student-auth";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to your VectorSkills student dashboard and profile.",
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const safeNext =
    typeof next === "string" && next.startsWith("/") && !next.startsWith("//")
      ? next
      : "/dashboard";

  const student = await getCurrentStudent();
  if (student) {
    redirect(safeNext);
  }

  return <StudentLoginForm nextPath={safeNext} />;
}
