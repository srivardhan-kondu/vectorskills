import { NextResponse } from "next/server";

/**
 * Waitlist signup endpoint.
 *
 * With WAITLIST_WEBHOOK_URL set, the signup is forwarded there (a Google
 * Sheet webhook, Zapier, your CRM — whatever you use). Without it, it just
 * logs, so the form works in development with no setup.
 *
 * Swap the forward for a database write when you have one.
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

  const signup = {
    name,
    email,
    stage: String(body.stage ?? ""),
    track: String(body.track ?? ""),
    college: String(body.college ?? ""),
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.WAITLIST_WEBHOOK_URL;

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signup),
      });
      if (!res.ok) throw new Error(`Webhook replied ${res.status}`);
    } catch (err) {
      console.error("[waitlist] forward failed", err);
      return NextResponse.json(
        { error: "We couldn't save that just now. Try again in a moment." },
        { status: 502 },
      );
    }
  } else {
    console.info("[waitlist] signup (no webhook configured)", signup);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
