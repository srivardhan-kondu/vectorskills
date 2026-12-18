"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Primitives";
import type { SessionStudent } from "@/lib/student-auth";
import { site } from "@/lib/site";

const STAGE_OPTIONS = [
  "Final year",
  "Pre-final year",
  "Graduated, looking",
  "Working, switching",
];

const TRACK_OPTIONS = [
  "GenAI fundamentals",
  "Building AI apps",
  "Automation & agents",
  "Not sure yet",
];

const field =
  "w-full rounded-btn border-2 border-line-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-ink disabled:opacity-60";
const label = "mb-1.5 block text-[13px] font-bold text-ink";

export function StudentProfileForm({
  initialStudent,
}: {
  initialStudent: SessionStudent;
}) {
  const router = useRouter();
  const [student, setStudent] = useState<SessionStudent>(initialStudent);
  const [name, setName] = useState(initialStudent.name);
  const [college, setCollege] = useState(initialStudent.college);
  const [stage, setStage] = useState(initialStudent.stage || "Final year");
  const [track, setTrack] = useState(
    initialStudent.track || "GenAI fundamentals",
  );
  const [saving, setSaving] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, college, stage, track }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to update profile.");
      setStudent(data.student);
      setMessage("Profile saved.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const referralUrl = student.referralCode
    ? `vectorskills.in/r/${student.referralCode}`
    : null;

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="mb-1 text-3xl font-extrabold text-ink sm:text-4xl">
            My profile
          </h1>
          <p className="text-[15px] text-ink-muted">
            {student.isDemo
              ? "Sample learner preview — sign in with a waitlist email to edit and save to Neon."
              : "Your Cohort 01 registration details synced with Neon."}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="text-sm font-bold text-brand-strong hover:text-ink"
        >
          ← Back to My learning
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <Card className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-brand text-2xl font-extrabold text-ink">
            {student.avatarUrl && !avatarFailed ? (
              <img
                src={student.avatarUrl}
                alt={student.name}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              student.initials
            )}
          </div>
          <p className="text-lg font-extrabold text-ink">{student.name}</p>
          <p className="mb-3 text-sm text-ink-muted">{student.email}</p>
          <div className="mb-5 flex flex-wrap justify-center gap-2">
            <Pill tone="outline" className="bg-brand-tint">
              {student.status}
            </Pill>
            {student.position ? (
              <Pill tone="ink">#{student.position}</Pill>
            ) : null}
          </div>

          {referralUrl ? (
            <div className="mb-5 rounded-xl border border-line bg-paper-sunken p-3 text-left">
              <p className="mb-1 text-[11px] font-bold tracking-[0.08em] text-brand-strong uppercase">
                Referral link
              </p>
              <p className="mb-2 truncate font-mono text-xs text-ink">
                {referralUrl}
              </p>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => {
                  navigator.clipboard?.writeText(`https://${referralUrl}`);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }}
              >
                {copied ? "Copied!" : "Copy referral link"}
              </Button>
            </div>
          ) : null}

          <Button
            type="button"
            variant="secondary"
            size="sm"
            fullWidth
            onClick={handleLogout}
          >
            Log out
          </Button>
        </Card>

        <Card className="p-7">
          <h2 className="mb-1 text-xl font-extrabold text-ink">
            Learner details
          </h2>
          <p className="mb-5 text-sm text-ink-muted">
            {site.cohort.label} starts {site.cohort.startDate} · target batch{" "}
            {site.cohort.seatsTarget}–{site.cohort.seatsTotal} builders.
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="p-name">
                  Full name
                </label>
                <input
                  id="p-name"
                  type="text"
                  required
                  disabled={student.isDemo || saving}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={field}
                />
              </div>
              <div>
                <label className={label} htmlFor="p-email">
                  Email
                </label>
                <input
                  id="p-email"
                  type="email"
                  disabled
                  value={student.email}
                  className={`${field} bg-paper-sunken`}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="p-stage">
                  Current stage
                </label>
                <select
                  id="p-stage"
                  disabled={student.isDemo || saving}
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className={field}
                >
                  {STAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="p-track">
                  Track interest
                </label>
                <select
                  id="p-track"
                  disabled={student.isDemo || saving}
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className={field}
                >
                  {TRACK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={label} htmlFor="p-college">
                College / organization
              </label>
              <input
                id="p-college"
                type="text"
                disabled={student.isDemo || saving}
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="Your college or company"
                className={field}
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm font-semibold text-alert">
                {error}
              </p>
            ) : null}

            {message ? (
              <p role="status" className="text-sm font-semibold text-success">
                {message}
              </p>
            ) : null}

            {!student.isDemo ? (
              <Button type="submit" disabled={saving}>
                {saving ? "Saving…" : "Save changes"}
              </Button>
            ) : (
              <Button href="/waitlist">Join waitlist to create your profile →</Button>
            )}
          </form>
        </Card>
      </div>
    </div>
  );
}
