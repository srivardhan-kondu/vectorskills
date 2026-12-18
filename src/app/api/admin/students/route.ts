import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import {
  listStudents,
  registerStudent,
  STUDENT_STATUSES,
  type StudentStatus,
} from "@/lib/students";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  try {
    const data = await listStudents({
      query: searchParams.get("q") ?? undefined,
      status: searchParams.get("status") ?? undefined,
      track: searchParams.get("track") ?? undefined,
      stage: searchParams.get("stage") ?? undefined,
    });
    return NextResponse.json(data);
  } catch (err) {
    console.error("[admin/students] list failed", err);
    return NextResponse.json(
      { error: "Failed to load students from Neon." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Valid name and email are required." },
      { status: 400 },
    );
  }

  const rawStatus = String(body.status ?? "waitlisted");
  const status: StudentStatus = STUDENT_STATUSES.includes(
    rawStatus as StudentStatus,
  )
    ? (rawStatus as StudentStatus)
    : "waitlisted";

  try {
    const result = await registerStudent({
      name,
      email,
      stage: String(body.stage ?? ""),
      track: String(body.track ?? ""),
      college: String(body.college ?? ""),
      status,
      notes: String(body.notes ?? ""),
    });
    return NextResponse.json(result, {
      status: result.alreadyRegistered ? 200 : 201,
    });
  } catch (err) {
    console.error("[admin/students] create failed", err);
    return NextResponse.json(
      { error: "Failed to save student." },
      { status: 500 },
    );
  }
}
