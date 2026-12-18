import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentAuthCard } from "@/components/auth/StudentAuthCard";
import {
  getCurrentStudent,
  isGoogleOAuthConfigured,
} from "@/lib/student-auth";

export const metadata: Metadata = {
  title: "Log in",
  description: "Sign in to your VectorSkills student dashboard and profile.",
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  const safeNext =
    typeof next === "string" && next.startsWith("/") && !next.startsWith("//")
      ? next
      : "/dashboard";

  const student = await getCurrentStudent();
  if (student) {
    redirect(safeNext);
  }

  return (
    <StudentAuthCard
      initialMode="login"
      nextPath={safeNext}
      initialError={typeof error === "string" ? error : ""}
      googleConfigured={isGoogleOAuthConfigured()}
    />
  );
}
