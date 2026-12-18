import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import { listStudents, type StudentCounts, type StudentRecord } from "@/lib/students";

export const metadata: Metadata = {
  title: "Admin — Registered students",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const adminConfigured = isAdminConfigured();
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return <AdminLoginForm adminConfigured={adminConfigured} />;
  }

  const dbConfigured = isDatabaseConfigured();
  let initialStudents: StudentRecord[] = [];
  let initialCounts: StudentCounts = {
    total: 0,
    waitlisted: 0,
    invited: 0,
    enrolled: 0,
    archived: 0,
  };
  let initialError = "";

  if (dbConfigured) {
    try {
      const data = await listStudents();
      initialStudents = data.students;
      initialCounts = data.counts;
    } catch (err) {
      initialError =
        err instanceof Error
          ? `Could not connect to Neon DB: ${err.message}`
          : "Could not load students from Neon DB.";
    }
  }

  return (
    <AdminDashboard
      dbConfigured={dbConfigured}
      initialStudents={initialStudents}
      initialCounts={initialCounts}
      initialError={initialError}
    />
  );
}
