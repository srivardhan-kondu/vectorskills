import crypto from "node:crypto";
import { ensureStudentsSchema, getSql } from "@/lib/db";
import {
  STUDENT_STATUSES,
  type AuthProvider,
  type StudentCounts,
  type StudentRecord,
  type StudentStatus,
} from "@/lib/student-types";

export {
  STUDENT_STATUSES,
  type AuthProvider,
  type StudentCounts,
  type StudentRecord,
  type StudentStatus,
};

type StudentRow = {
  id: number;
  position: number;
  name: string;
  email: string;
  stage: string;
  track: string;
  college: string;
  status: string;
  referral_code: string;
  referred_by: string | null;
  referral_count: number;
  notes: string;
  password_hash: string | null;
  auth_provider: string | null;
  google_id: string | null;
  avatar_url: string | null;
  created_at: Date | string;
  updated_at: Date | string;
};

function mapRow(row: StudentRow): StudentRecord {
  const status = STUDENT_STATUSES.includes(row.status as StudentStatus)
    ? (row.status as StudentStatus)
    : "waitlisted";
  const authProvider: AuthProvider =
    row.auth_provider === "email" || row.auth_provider === "google"
      ? row.auth_provider
      : "waitlist";
  return {
    id: Number(row.id),
    position: Number(row.position),
    name: row.name,
    email: row.email,
    stage: row.stage,
    track: row.track,
    college: row.college,
    status,
    referralCode: row.referral_code,
    referredBy: row.referred_by,
    referralCount: Number(row.referral_count ?? 0),
    notes: row.notes ?? "",
    authProvider,
    avatarUrl: row.avatar_url ?? "",
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, expectedHex] = storedHash.split(":");
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, "hex");
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function generateReferralCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let code = "VS";
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return code;
}

export async function registerStudent(input: {
  name: string;
  email: string;
  stage?: string;
  track?: string;
  college?: string;
  referredBy?: string | null;
  status?: StudentStatus;
  notes?: string;
  passwordHash?: string | null;
  authProvider?: AuthProvider;
  googleId?: string | null;
  avatarUrl?: string;
}): Promise<{ student: StudentRecord; alreadyRegistered: boolean }> {
  await ensureStudentsSchema();
  const sql = getSql();

  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = (await sql`
    SELECT * FROM students WHERE email = ${normalizedEmail} LIMIT 1
  `) as StudentRow[];

  if (existing.length > 0) {
    return { student: mapRow(existing[0]), alreadyRegistered: true };
  }

  const refCodeInput = input.referredBy?.trim().toUpperCase() || null;
  let validReferrerCode: string | null = null;
  if (refCodeInput) {
    const referrer = (await sql`
      SELECT referral_code FROM students WHERE referral_code = ${refCodeInput} LIMIT 1
    `) as Array<{ referral_code: string }>;
    if (referrer.length > 0) {
      validReferrerCode = referrer[0].referral_code;
    }
  }

  const status: StudentStatus =
    input.status && STUDENT_STATUSES.includes(input.status)
      ? input.status
      : "waitlisted";
  const authProvider: AuthProvider = input.authProvider ?? "waitlist";

  let created: StudentRow | null = null;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const referralCode = generateReferralCode();
    try {
      const inserted = (await sql`
        INSERT INTO students (
          name, email, stage, track, college, status, referral_code, referred_by, notes,
          password_hash, auth_provider, google_id, avatar_url
        )
        VALUES (
          ${input.name.trim()},
          ${normalizedEmail},
          ${(input.stage ?? "").trim()},
          ${(input.track ?? "").trim()},
          ${(input.college ?? "").trim()},
          ${status},
          ${referralCode},
          ${validReferrerCode},
          ${(input.notes ?? "").trim()},
          ${input.passwordHash ?? null},
          ${authProvider},
          ${input.googleId ?? null},
          ${(input.avatarUrl ?? "").trim()}
        )
        RETURNING *
      `) as StudentRow[];
      created = inserted[0];
      break;
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message.includes("students_email_key")) {
        const dupe = (await sql`
          SELECT * FROM students WHERE email = ${normalizedEmail} LIMIT 1
        `) as StudentRow[];
        if (dupe.length > 0) {
          return { student: mapRow(dupe[0]), alreadyRegistered: true };
        }
      }
      if (!message.includes("students_referral_code_key") || attempt === 3) {
        throw err;
      }
    }
  }

  if (!created) {
    throw new Error("Could not register student.");
  }

  if (validReferrerCode) {
    await sql`
      UPDATE students
      SET referral_count = referral_count + 1,
          updated_at = NOW()
      WHERE referral_code = ${validReferrerCode}
    `;
  }

  return { student: mapRow(created), alreadyRegistered: false };
}

export async function signUpStudentWithPassword(input: {
  name: string;
  email: string;
  password: string;
  stage?: string;
  track?: string;
  college?: string;
  referredBy?: string | null;
}): Promise<
  | { ok: true; student: StudentRecord }
  | { ok: false; reason: "already_exists" }
> {
  await ensureStudentsSchema();
  const sql = getSql();
  const normalizedEmail = input.email.trim().toLowerCase();
  const passwordHash = hashPassword(input.password);

  const existing = (await sql`
    SELECT * FROM students WHERE email = ${normalizedEmail} LIMIT 1
  `) as StudentRow[];

  if (existing.length > 0) {
    const row = existing[0];
    if (row.password_hash) {
      return { ok: false, reason: "already_exists" };
    }
    const updated = (await sql`
      UPDATE students
      SET
        name = COALESCE(NULLIF(${input.name.trim()}, ''), name),
        stage = COALESCE(NULLIF(${(input.stage ?? "").trim()}, ''), stage),
        track = COALESCE(NULLIF(${(input.track ?? "").trim()}, ''), track),
        college = COALESCE(NULLIF(${(input.college ?? "").trim()}, ''), college),
        password_hash = ${passwordHash},
        auth_provider = CASE WHEN auth_provider = 'google' THEN 'google' ELSE 'email' END,
        updated_at = NOW()
      WHERE id = ${row.id}
      RETURNING *
    `) as StudentRow[];
    return { ok: true, student: mapRow(updated[0]) };
  }

  const created = await registerStudent({
    name: input.name,
    email: normalizedEmail,
    stage: input.stage,
    track: input.track,
    college: input.college,
    referredBy: input.referredBy,
    passwordHash,
    authProvider: "email",
  });

  return { ok: true, student: created.student };
}

export async function authenticateStudentWithPassword(
  email: string,
  password: string,
): Promise<
  | { ok: true; student: StudentRecord }
  | { ok: false; reason: "not_found" | "google_only" | "no_password" | "wrong_password" }
> {
  await ensureStudentsSchema();
  const sql = getSql();
  const normalizedEmail = email.trim().toLowerCase();

  const rows = (await sql`
    SELECT * FROM students WHERE email = ${normalizedEmail} LIMIT 1
  `) as StudentRow[];

  if (rows.length === 0) {
    return { ok: false, reason: "not_found" };
  }

  const row = rows[0];
  if (!row.password_hash) {
    return {
      ok: false,
      reason: row.auth_provider === "google" ? "google_only" : "no_password",
    };
  }

  if (!verifyPassword(password, row.password_hash)) {
    return { ok: false, reason: "wrong_password" };
  }

  return { ok: true, student: mapRow(row) };
}

export async function upsertGoogleStudent(input: {
  googleId: string;
  email: string;
  name: string;
  avatarUrl?: string;
}): Promise<StudentRecord> {
  await ensureStudentsSchema();
  const sql = getSql();
  const normalizedEmail = input.email.trim().toLowerCase();

  const byGoogle = (await sql`
    SELECT * FROM students WHERE google_id = ${input.googleId} LIMIT 1
  `) as StudentRow[];

  if (byGoogle.length > 0) {
    const updated = (await sql`
      UPDATE students
      SET
        avatar_url = COALESCE(NULLIF(${(input.avatarUrl ?? "").trim()}, ''), avatar_url),
        name = COALESCE(NULLIF(name, ''), ${input.name.trim()}),
        updated_at = NOW()
      WHERE id = ${byGoogle[0].id}
      RETURNING *
    `) as StudentRow[];
    return mapRow(updated[0]);
  }

  const byEmail = (await sql`
    SELECT * FROM students WHERE email = ${normalizedEmail} LIMIT 1
  `) as StudentRow[];

  if (byEmail.length > 0) {
    const updated = (await sql`
      UPDATE students
      SET
        google_id = ${input.googleId},
        auth_provider = 'google',
        avatar_url = COALESCE(NULLIF(${(input.avatarUrl ?? "").trim()}, ''), avatar_url),
        name = COALESCE(NULLIF(name, ''), ${input.name.trim()}),
        updated_at = NOW()
      WHERE id = ${byEmail[0].id}
      RETURNING *
    `) as StudentRow[];
    return mapRow(updated[0]);
  }

  const created = await registerStudent({
    name: input.name || normalizedEmail.split("@")[0] || "Learner",
    email: normalizedEmail,
    authProvider: "google",
    googleId: input.googleId,
    avatarUrl: input.avatarUrl ?? "",
  });

  return created.student;
}

export async function listStudents(filters?: {
  query?: string;
  status?: string;
  track?: string;
  stage?: string;
}): Promise<{ students: StudentRecord[]; counts: StudentCounts }> {
  await ensureStudentsSchema();
  const sql = getSql();

  const search = filters?.query?.trim() ? `%${filters.query.trim()}%` : null;
  const status =
    filters?.status && filters.status !== "all" ? filters.status : null;
  const track = filters?.track && filters.track !== "all" ? filters.track : null;
  const stage = filters?.stage && filters.stage !== "all" ? filters.stage : null;

  const [rawRows, rawCounts] = await Promise.all([
    sql`
      SELECT *
      FROM students
      WHERE (${status}::text IS NULL OR status = ${status})
        AND (${track}::text IS NULL OR track = ${track})
        AND (${stage}::text IS NULL OR stage = ${stage})
        AND (
          ${search}::text IS NULL
          OR name ILIKE ${search}
          OR email ILIKE ${search}
          OR college ILIKE ${search}
          OR referral_code ILIKE ${search}
        )
      ORDER BY created_at DESC, id DESC
    `,
    sql`
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE status = 'waitlisted')::int AS waitlisted,
        COUNT(*) FILTER (WHERE status = 'invited')::int AS invited,
        COUNT(*) FILTER (WHERE status = 'enrolled')::int AS enrolled,
        COUNT(*) FILTER (WHERE status = 'archived')::int AS archived
      FROM students
    `,
  ]);

  const rows = rawRows as StudentRow[];
  const countRows = rawCounts as StudentCounts[];

  const counts = countRows[0] ?? {
    total: 0,
    waitlisted: 0,
    invited: 0,
    enrolled: 0,
    archived: 0,
  };

  return {
    students: rows.map(mapRow),
    counts: {
      total: Number(counts.total ?? 0),
      waitlisted: Number(counts.waitlisted ?? 0),
      invited: Number(counts.invited ?? 0),
      enrolled: Number(counts.enrolled ?? 0),
      archived: Number(counts.archived ?? 0),
    },
  };
}

export async function getStudentByEmail(
  email: string,
): Promise<StudentRecord | null> {
  await ensureStudentsSchema();
  const sql = getSql();
  const normalized = email.trim().toLowerCase();
  const rows = (await sql`
    SELECT * FROM students WHERE email = ${normalized} LIMIT 1
  `) as StudentRow[];
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function getStudentById(
  id: number,
): Promise<StudentRecord | null> {
  await ensureStudentsSchema();
  const sql = getSql();
  const rows = (await sql`
    SELECT * FROM students WHERE id = ${id} LIMIT 1
  `) as StudentRow[];
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function updateStudentProfile(
  id: number,
  patch: { name?: string; college?: string; stage?: string; track?: string },
): Promise<StudentRecord | null> {
  await ensureStudentsSchema();
  const sql = getSql();
  const name = typeof patch.name === "string" ? patch.name.trim() : null;
  const hasCollege = typeof patch.college === "string";
  const hasStage = typeof patch.stage === "string";
  const hasTrack = typeof patch.track === "string";

  const rows = (await sql`
    UPDATE students
    SET
      name = COALESCE(NULLIF(${name}, ''), name),
      college = CASE WHEN ${hasCollege} THEN ${(patch.college ?? "").trim()} ELSE college END,
      stage = CASE WHEN ${hasStage} THEN ${(patch.stage ?? "").trim()} ELSE stage END,
      track = CASE WHEN ${hasTrack} THEN ${(patch.track ?? "").trim()} ELSE track END,
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `) as StudentRow[];

  return rows[0] ? mapRow(rows[0]) : null;
}

export async function updateStudent(
  id: number,
  patch: { status?: StudentStatus; notes?: string },
): Promise<StudentRecord | null> {
  await ensureStudentsSchema();
  const sql = getSql();

  const nextStatus =
    patch.status && STUDENT_STATUSES.includes(patch.status)
      ? patch.status
      : null;
  const hasNotes = typeof patch.notes === "string";

  const rows = (await sql`
    UPDATE students
    SET
      status = COALESCE(${nextStatus}, status),
      notes = CASE WHEN ${hasNotes} THEN ${patch.notes ?? ""} ELSE notes END,
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `) as StudentRow[];

  return rows[0] ? mapRow(rows[0]) : null;
}

export async function deleteStudent(id: number): Promise<boolean> {
  await ensureStudentsSchema();
  const sql = getSql();
  const rows = (await sql`
    DELETE FROM students WHERE id = ${id} RETURNING id
  `) as Array<{ id: number }>;
  return rows.length > 0;
}

function escapeCsvCell(value: string | number | null | undefined): string {
  const raw = String(value ?? "");
  const formulaSafe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  if (/[",\r\n]/.test(formulaSafe)) {
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }
  return formulaSafe;
}

export function studentsToCsv(students: StudentRecord[]): string {
  const headers = [
    "Position",
    "Name",
    "Email",
    "Status",
    "Stage",
    "Track",
    "College",
    "Referral Code",
    "Referred By",
    "Referrals",
    "Notes",
    "Registered At",
  ];
  const lines = [headers.join(",")];
  for (const s of students) {
    lines.push(
      [
        s.position,
        s.name,
        s.email,
        s.status,
        s.stage,
        s.track,
        s.college,
        s.referralCode,
        s.referredBy ?? "",
        s.referralCount,
        s.notes,
        s.createdAt,
      ]
        .map(escapeCsvCell)
        .join(","),
    );
  }
  return lines.join("\r\n");
}
