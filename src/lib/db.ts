import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let schemaReadyPromise: Promise<void> | null = null;

/** Returns true when a Neon Postgres connection string is configured. */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/** Returns the memoized Neon HTTP SQL client. Throws if DATABASE_URL is missing. */
export function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is not configured.");
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

/**
 * Ensures the students table, position sequence, and indexes exist in Neon.
 * Memoized per process so DDL runs at most once per cold start.
 */
export async function ensureStudentsSchema(): Promise<void> {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      const sql = getSql();
      await sql`CREATE SEQUENCE IF NOT EXISTS students_position_seq START 1`;
      await sql`
        CREATE TABLE IF NOT EXISTS students (
          id SERIAL PRIMARY KEY,
          position INTEGER NOT NULL DEFAULT nextval('students_position_seq'),
          name TEXT NOT NULL,
          email TEXT NOT NULL UNIQUE,
          stage TEXT NOT NULL DEFAULT '',
          track TEXT NOT NULL DEFAULT '',
          college TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'waitlisted',
          referral_code TEXT NOT NULL UNIQUE,
          referred_by TEXT,
          referral_count INTEGER NOT NULL DEFAULT 0,
          notes TEXT NOT NULL DEFAULT '',
          password_hash TEXT,
          auth_provider TEXT NOT NULL DEFAULT 'waitlist',
          google_id TEXT UNIQUE,
          avatar_url TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`ALTER TABLE students ADD COLUMN IF NOT EXISTS password_hash TEXT`;
      await sql`ALTER TABLE students ADD COLUMN IF NOT EXISTS auth_provider TEXT NOT NULL DEFAULT 'waitlist'`;
      await sql`ALTER TABLE students ADD COLUMN IF NOT EXISTS google_id TEXT UNIQUE`;
      await sql`ALTER TABLE students ADD COLUMN IF NOT EXISTS avatar_url TEXT NOT NULL DEFAULT ''`;
      await sql`CREATE INDEX IF NOT EXISTS students_status_idx ON students (status)`;
      await sql`CREATE INDEX IF NOT EXISTS students_created_at_idx ON students (created_at DESC)`;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  return schemaReadyPromise;
}
