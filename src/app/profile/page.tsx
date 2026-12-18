import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { StudentProfileForm } from "@/components/auth/StudentProfileForm";
import { AppHeader } from "@/components/layout/AppHeader";
import { getCurrentStudent } from "@/lib/student-auth";

export const metadata: Metadata = {
  title: "My profile",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const student = await getCurrentStudent();
  if (!student) {
    redirect("/login?next=/profile");
  }

  return (
    <div className="min-h-screen bg-paper-sunken">
      <AppHeader current="My profile" student={student} />
      <main>
        <StudentProfileForm initialStudent={student} />
      </main>
    </div>
  );
}
