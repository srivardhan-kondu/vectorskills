import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { registerStudent } from "@/lib/students";

/**
 * Waitlist signup endpoint.
 *
 * Persists signups to Neon Postgres when DATABASE_URL is configured, and also
 * forwards to WAITLIST_WEBHOOK_URL if set. Without either, it logs to the
 * server console so the form still works in local development.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();

  if (!name || !email) {
    return NextResponse.json(
      { error: "Name and email are both required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "That email doesn't look right." },
      { status: 400 },
    );
  }

  const stage = String(body.stage ?? "").trim();
  const track = String(body.track ?? "").trim();
  const college = String(body.college ?? "").trim();
  const referredBy = String(body.referredBy ?? "").trim() || null;

  let position: number | null = null;
  let referralCode: string | null = null;
  let alreadyRegistered = false;
  let persisted = false;

  if (isDatabaseConfigured()) {
    try {
      const result = await registerStudent({
        name,
        email,
        stage,
        track,
        college,
        referredBy,
      });
      position = result.student.position;
      referralCode = result.student.referralCode;
      alreadyRegistered = result.alreadyRegistered;
      persisted = true;
    } catch (err) {
      console.error("[waitlist] neon insert failed", err);
      return NextResponse.json(
        { error: "We couldn't save your spot just now. Try again in a moment." },
        { status: 500 },
      );
    }
  }

  const signup = {
    name,
    email,
    stage,
    track,
    college,
    referredBy,
    position,
    referralCode,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.WAITLIST_WEBHOOK_URL?.trim();

  if (webhook && !alreadyRegistered) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signup),
      });
      if (!res.ok) throw new Error(`Webhook replied ${res.status}`);
    } catch (err) {
      console.error("[waitlist] forward failed", err);
      if (!persisted) {
        return NextResponse.json(
          { error: "We couldn't save that just now. Try again in a moment." },
          { status: 502 },
        );
      }
    }
  } else if (!persisted) {
    console.info("[waitlist] signup (no DB or webhook configured)", signup);
  }

  return NextResponse.json(
    {
      ok: true,
      position,
      referralCode,
      alreadyRegistered,
      persisted,
    },
    { status: alreadyRegistered ? 200 : 201 },
  );
}
