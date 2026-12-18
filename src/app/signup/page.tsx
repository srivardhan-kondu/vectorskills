import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentAuthCard } from "@/components/auth/StudentAuthCard";
import {
  getCurrentStudent,
  isGoogleOAuthConfigured,
} from "@/lib/student-auth";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create your VectorSkills student account for Cohort 01.",
};

export const dynamic = "force-dynamic";

export default async function SignupPage({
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
      initialMode="signup"
      nextPath={safeNext}
      initialError={typeof error === "string" ? error : ""}
      googleConfigured={isGoogleOAuthConfigured()}
    />
  );
}
