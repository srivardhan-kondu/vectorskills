import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import {
  createStudentSessionToken,
  DEMO_STUDENT,
  getStudentCookieOptions,
  toSessionStudent,
} from "@/lib/student-auth";
import { authenticateStudentWithPassword } from "@/lib/students";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (body.demo === true) {
    const token = createStudentSessionToken(0, true);
    const res = NextResponse.json({ ok: true, student: DEMO_STUDENT });
    res.cookies.set(
      getStudentCookieOptions().name,
      token,
      getStudentCookieOptions(),
    );
    return res;
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!password) {
    return NextResponse.json(
      { error: "Please enter your password." },
      { status: 400 },
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Database is not configured yet. Try the sample learner preview below.",
      },
      { status: 503 },
    );
  }

  try {
    const result = await authenticateStudentWithPassword(email, password);
    if (!result.ok) {
      if (result.reason === "google_only") {
        return NextResponse.json(
          {
            error:
              "This account uses Google sign-in. Click Continue with Google above, or Sign up to add a password.",
          },
          { status: 401 },
        );
      }
      if (result.reason === "no_password") {
        return NextResponse.json(
          {
            error:
              "You're on the waitlist without a password yet. Switch to Sign up with this email or Continue with Google.",
            suggestSignup: true,
          },
          { status: 401 },
        );
      }
      if (result.reason === "not_found") {
        return NextResponse.json(
          {
            error:
              "No account found for that email. Sign up or Continue with Google to get started.",
            suggestSignup: true,
          },
          { status: 401 },
        );
      }
      return NextResponse.json(
        { error: "Incorrect email or password." },
        { status: 401 },
      );
    }

    const token = createStudentSessionToken(result.student.id, false);
    const res = NextResponse.json({
      ok: true,
      student: toSessionStudent(result.student),
    });
    res.cookies.set(
      getStudentCookieOptions().name,
      token,
      getStudentCookieOptions(),
    );
    return res;
  } catch (err) {
    console.error("[auth/login] failed", err);
    return NextResponse.json(
      { error: "Could not sign in right now. Try again in a moment." },
      { status: 500 },
    );
  }
}
