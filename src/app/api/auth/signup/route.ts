import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import {
  createStudentSessionToken,
  getStudentCookieOptions,
  toSessionStudent,
} from "@/lib/student-auth";
import { signUpStudentWithPassword } from "@/lib/students";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const stage = String(body.stage ?? "").trim();
  const track = String(body.track ?? "").trim();
  const college = String(body.college ?? "").trim();
  const referredBy = String(body.referredBy ?? "").trim() || null;

  if (!name) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 },
    );
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters." },
      { status: 400 },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured yet." },
      { status: 503 },
    );
  }

  try {
    const result = await signUpStudentWithPassword({
      name,
      email,
      password,
      stage,
      track,
      college,
      referredBy,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: "An account with this email already exists. Log in instead." },
        { status: 409 },
      );
    }

    const token = createStudentSessionToken(result.student.id, false);
    const res = NextResponse.json(
      { ok: true, student: toSessionStudent(result.student) },
      { status: 201 },
    );
    res.cookies.set(
      getStudentCookieOptions().name,
      token,
      getStudentCookieOptions(),
    );
    return res;
  } catch (err) {
    console.error("[auth/signup] failed", err);
    return NextResponse.json(
      { error: "Could not create your account right now. Try again." },
      { status: 500 },
    );
  }
}
