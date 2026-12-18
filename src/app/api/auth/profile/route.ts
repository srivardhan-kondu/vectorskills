import { NextResponse } from "next/server";
import {
  getCurrentStudent,
  toSessionStudent,
} from "@/lib/student-auth";
import { updateStudentProfile } from "@/lib/students";

export async function GET() {
  const student = await getCurrentStudent();
  if (!student) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ student });
}

export async function PATCH(request: Request) {
  const student = await getCurrentStudent();
  if (!student) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (student.isDemo) {
    return NextResponse.json(
      {
        error:
          "Demo preview changes aren't saved to Neon. Sign in with a waitlist email to save your profile.",
      },
      { status: 400 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : undefined;
  if (name !== undefined && name.length === 0) {
    return NextResponse.json(
      { error: "Name cannot be empty." },
      { status: 400 },
    );
  }

  try {
    const updated = await updateStudentProfile(student.id, {
      name,
      college:
        typeof body.college === "string" ? body.college : undefined,
      stage: typeof body.stage === "string" ? body.stage : undefined,
      track: typeof body.track === "string" ? body.track : undefined,
    });
    if (!updated) {
      return NextResponse.json({ error: "Student not found." }, { status: 404 });
    }
    return NextResponse.json({ student: toSessionStudent(updated) });
  } catch (err) {
    console.error("[auth/profile] update failed", err);
    return NextResponse.json(
      { error: "Failed to save profile." },
      { status: 500 },
    );
  }
}
