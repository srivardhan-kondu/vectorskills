import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import {
  createStudentSessionToken,
  getRequestOrigin,
  getStudentCookieOptions,
  GOOGLE_STATE_COOKIE,
  isGoogleOAuthConfigured,
} from "@/lib/student-auth";
import { upsertGoogleStudent } from "@/lib/students";

function redirectWithError(origin: string, code: string) {
  const url = new URL("/login", origin);
  url.searchParams.set("error", code);
  const res = NextResponse.redirect(url);
  res.cookies.delete(GOOGLE_STATE_COOKIE);
  return res;
}

export async function GET(request: Request) {
  const origin = getRequestOrigin(request);

  if (!isGoogleOAuthConfigured() || !isDatabaseConfigured()) {
    return redirectWithError(origin, "google_not_configured");
  }

  const { searchParams } = new URL(request.url);
  const oauthError = searchParams.get("error");
  if (oauthError) {
    return redirectWithError(origin, "google_cancelled");
  }

  const code = searchParams.get("code") ?? "";
  const state = searchParams.get("state") ?? "";
  if (!code || !state) {
    return redirectWithError(origin, "google_invalid_state");
  }

  const store = await cookies();
  const storedState = store.get(GOOGLE_STATE_COOKIE)?.value ?? "";
  const [expectedNonce, encodedNext] = storedState.split(".");
  if (!expectedNonce) {
    return redirectWithError(origin, "google_invalid_state");
  }

  const bufA = Buffer.from(state);
  const bufB = Buffer.from(expectedNonce);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return redirectWithError(origin, "google_invalid_state");
  }

  let nextPath = "/dashboard";
  if (encodedNext) {
    try {
      const decoded = Buffer.from(encodedNext, "base64url").toString("utf8");
      if (decoded.startsWith("/") && !decoded.startsWith("//")) {
        nextPath = decoded;
      }
    } catch {
      nextPath = "/dashboard";
    }
  }

  try {
    const redirectUri = `${origin}/api/auth/google/callback`;
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!.trim(),
        client_secret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      console.error("[auth/google] token exchange failed", await tokenRes.text());
      return redirectWithError(origin, "google_failed");
    }

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      return redirectWithError(origin, "google_failed");
    }

    const userRes = await fetch(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      },
    );

    if (!userRes.ok) {
      return redirectWithError(origin, "google_failed");
    }

    const profile = (await userRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };

    if (!profile.sub || !profile.email || profile.email_verified === false) {
      return redirectWithError(origin, "google_unverified");
    }

    const student = await upsertGoogleStudent({
      googleId: profile.sub,
      email: profile.email,
      name: profile.name ?? profile.email.split("@")[0] ?? "Learner",
      avatarUrl: profile.picture ?? "",
    });

    const sessionToken = createStudentSessionToken(student.id, false);
    const res = NextResponse.redirect(new URL(nextPath, origin));
    res.cookies.delete(GOOGLE_STATE_COOKIE);
    res.cookies.set(
      getStudentCookieOptions().name,
      sessionToken,
      getStudentCookieOptions(),
    );
    return res;
  } catch (err) {
    console.error("[auth/google/callback] error", err);
    return redirectWithError(origin, "google_failed");
  }
}
