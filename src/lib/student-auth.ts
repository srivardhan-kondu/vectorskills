import crypto from "node:crypto";
import { cookies } from "next/headers";
import { isDatabaseConfigured } from "@/lib/db";
import { getStudentById } from "@/lib/students";
import type {
  AuthProvider,
  StudentRecord,
  StudentStatus,
} from "@/lib/student-types";

export const STUDENT_COOKIE_NAME = "vs_student_session";
export const GOOGLE_STATE_COOKIE = "vs_google_oauth_state";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 14;

export function getRequestOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  return new URL(request.url).origin;
}

export type SessionStudent = {
  id: number;
  isDemo: boolean;
  name: string;
  firstName: string;
  initials: string;
  email: string;
  stage: string;
  track: string;
  college: string;
  status: StudentStatus;
  position: number | null;
  referralCode: string | null;
  authProvider: AuthProvider;
  avatarUrl: string;
};

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim(),
  );
}

export function computeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "VS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function toSessionStudent(record: StudentRecord): SessionStudent {
  const firstName = record.name.trim().split(/\s+/)[0] || "Learner";
  return {
    id: record.id,
    isDemo: false,
    name: record.name,
    firstName,
    initials: computeInitials(record.name),
    email: record.email,
    stage: record.stage,
    track: record.track,
    college: record.college,
    status: record.status,
    position: record.position,
    referralCode: record.referralCode,
    authProvider: record.authProvider,
    avatarUrl: record.avatarUrl,
  };
}

export const DEMO_STUDENT: SessionStudent = {
  id: 0,
  isDemo: true,
  name: "Ananya R.",
  firstName: "Ananya",
  initials: "AR",
  email: "ananya@vectorskills.in",
  stage: "Final year",
  track: "Building AI apps",
  college: "Sample learner preview",
  status: "enrolled",
  position: 1,
  referralCode: "VSDEMO",
  authProvider: "waitlist",
  avatarUrl: "",
};

function getSigningSecret(): string {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const seed =
    process.env.DATABASE_URL?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    "vectorskills-local-dev";
  return crypto
    .createHash("sha256")
    .update(`vectorskills-student-session:${seed}`)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createStudentSessionToken(studentId: number, isDemo = false): string {
  const issuedAt = Math.floor(Date.now() / 1000);
  const kind = isDemo ? "demo" : "student";
  const payload = `${kind}.${studentId}.${issuedAt}`;
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyStudentSessionToken(
  token: string | undefined,
): { studentId: number; isDemo: boolean } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;
  const [kind, rawId, rawIssuedAt, sig] = parts;
  if (kind !== "student" && kind !== "demo") return null;

  const studentId = Number(rawId);
  const issuedAt = Number(rawIssuedAt);
  if (!Number.isInteger(studentId) || !Number.isFinite(issuedAt)) return null;

  const age = Math.floor(Date.now() / 1000) - issuedAt;
  if (age < 0 || age > SESSION_MAX_AGE_SECONDS) return null;

  const payload = `${kind}.${rawId}.${rawIssuedAt}`;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");
  if (!safeEqual(sig, expectedSig)) return null;

  return { studentId, isDemo: kind === "demo" };
}

export function getStudentCookieOptions() {
  return {
    name: STUDENT_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function getCurrentStudent(): Promise<SessionStudent | null> {
  const store = await cookies();
  const parsed = verifyStudentSessionToken(
    store.get(STUDENT_COOKIE_NAME)?.value,
  );
  if (!parsed) return null;
  if (parsed.isDemo) return DEMO_STUDENT;
  if (!isDatabaseConfigured()) return null;

  try {
    const record = await getStudentById(parsed.studentId);
    return record ? toSessionStudent(record) : null;
  } catch {
    return null;
  }
}
