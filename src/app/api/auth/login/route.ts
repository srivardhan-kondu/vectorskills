import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import {
  createStudentSessionToken,
  DEMO_STUDENT,
  getStudentCookieOptions,
  toSessionStudent,
} from "@/lib/student-auth";
import { getStudentByEmail } from "@/lib/students";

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
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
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
    const student = await getStudentByEmail(email);
    if (!student) {
      return NextResponse.json(
        {
          error:
            "We couldn't find that email on Cohort 01 yet. Join the waitlist first, or open the demo preview.",
          notFound: true,
        },
        { status: 404 },
      );
    }

    const token = createStudentSessionToken(student.id, false);
    const res = NextResponse.json({
      ok: true,
      student: toSessionStudent(student),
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
