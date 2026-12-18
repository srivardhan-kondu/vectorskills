"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Primitives";
import {
  STUDENT_STATUSES,
  type StudentCounts,
  type StudentRecord,
  type StudentStatus,
} from "@/lib/student-types";

const STATUS_STYLES: Record<StudentStatus, string> = {
  waitlisted: "border-brand-strong bg-brand-tint text-brand-strong",
  invited: "border-info bg-[#e3ecf7] text-info",
  enrolled: "border-success bg-[#e3f3ee] text-success",
  archived: "border-line-strong bg-paper-sunken text-ink-muted",
};

const TRACK_OPTIONS = [
  "GenAI fundamentals",
  "Building AI apps",
  "Automation & agents",
  "Not sure yet",
];

const STAGE_OPTIONS = [
  "Final year",
  "Pre-final year",
  "Graduated, looking",
  "Working, switching",
];

type Props = {
  dbConfigured: boolean;
  initialStudents: StudentRecord[];
  initialCounts: StudentCounts;
  initialError?: string;
};

function computeCounts(list: StudentRecord[]): StudentCounts {
  return {
    total: list.length,
    waitlisted: list.filter((s) => s.status === "waitlisted").length,
    invited: list.filter((s) => s.status === "invited").length,
    enrolled: list.filter((s) => s.status === "enrolled").length,
    archived: list.filter((s) => s.status === "archived").length,
  };
}

export function AdminDashboard({
  dbConfigured,
  initialStudents,
  initialCounts,
  initialError = "",
}: Props) {
  const router = useRouter();
  const [students, setStudents] = useState<StudentRecord[]>(initialStudents);
  const [counts, setCounts] = useState<StudentCounts>(initialCounts);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [trackFilter, setTrackFilter] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(initialError);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [editingNotesId, setEditingNotesId] = useState<number | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [adding, setAdding] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (trackFilter !== "all" && s.track !== trackFilter) return false;
      if (stageFilter !== "all" && s.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.college.toLowerCase().includes(q) ||
        s.referralCode.toLowerCase().includes(q)
      );
    });
  }, [students, query, statusFilter, trackFilter, stageFilter]);

  const exportUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (trackFilter !== "all") params.set("track", trackFilter);
    if (stageFilter !== "all") params.set("stage", stageFilter);
    const qs = params.toString();
    return `/api/admin/students/export${qs ? `?${qs}` : ""}`;
  }, [query, statusFilter, trackFilter, stageFilter]);

  async function refresh() {
    if (!dbConfigured) return;
    setLoading(true);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/students", { cache: "no-store" });
      if (res.status === 401) {
        router.refresh();
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Refresh failed.");
      setStudents(data.students);
      setCounts(data.counts);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not refresh.");
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id: number, status: StudentStatus) {
    setSavingId(id);
    setFeedback("");
    const previous = students;
    const nextList = students.map((s) => (s.id === id ? { ...s, status } : s));
    setStudents(nextList);
    setCounts(computeCounts(nextList));

    try {
      const res = await fetch(`/api/admin/students/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Update failed.");
      setStudents((curr) =>
        curr.map((s) => (s.id === id ? data.student : s)),
      );
    } catch (err) {
      setStudents(previous);
      setCounts(computeCounts(previous));
      setFeedback(err instanceof Error ? err.message : "Could not update status.");
    } finally {
      setSavingId(null);
    }
  }

  async function handleSaveNotes(id: number) {
    setSavingId(id);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/students/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: notesDraft }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Could not save note.");
      setStudents((curr) =>
        curr.map((s) => (s.id === id ? data.student : s)),
      );
      setEditingNotesId(null);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not save note.");
    } finally {
      setSavingId(null);
    }
  }

  async function handleDelete(id: number) {
    setSavingId(id);
    setFeedback("");
    try {
      const res = await fetch(`/api/admin/students/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Delete failed.");
      const nextList = students.filter((s) => s.id !== id);
      setStudents(nextList);
      setCounts(computeCounts(nextList));
      setConfirmDeleteId(null);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not delete record.");
    } finally {
      setSavingId(null);
    }
  }

  async function handleAddStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAdding(true);
    setFeedback("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/admin/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Could not add student.");
      form.reset();
      setShowAddForm(false);
      await refresh();
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not add student.");
    } finally {
      setAdding(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const inputClass =
    "rounded-btn border-2 border-line-strong bg-paper-raised px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink";

  return (
    <div className="min-h-screen bg-paper-sunken">
      <header className="border-b border-line bg-paper px-6 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="VectorSkills home">
              <Image
                src="/mark.png"
                alt="VectorSkills"
                width={480}
                height={533}
                className="h-9 w-auto"
              />
            </Link>
            <Pill tone="ink">Admin · Neon DB</Pill>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/waitlist"
              className="text-sm font-semibold text-ink-muted hover:text-ink"
            >
              Waitlist page
            </Link>
            <Link
              href="/"
              className="text-sm font-semibold text-ink-muted hover:text-ink"
            >
              Main site
            </Link>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Log out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="mb-1 text-3xl font-extrabold text-ink sm:text-4xl">
              Registered students
            </h1>
            <p className="text-[15px] text-ink-muted">
              Live registrations stored in Neon Postgres, ordered newest first.
            </p>
          </div>

          {dbConfigured ? (
            <div className="flex flex-wrap gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowAddForm((v) => !v)}
              >
                {showAddForm ? "Close form" : "+ Add student"}
              </Button>
              <Button variant="secondary" size="sm" onClick={refresh} disabled={loading}>
                {loading ? "Refreshing…" : "Refresh"}
              </Button>
              <a
                href={exportUrl}
                className="inline-flex items-center justify-center rounded-btn border-2 border-ink bg-brand px-5 py-3 text-[15px] font-bold text-ink shadow-stamp transition-[transform,box-shadow] duration-[80ms] ease-out hover:-translate-y-0.5 hover:shadow-stamp-lg active:translate-y-1 active:shadow-none no-underline"
              >
                Export CSV
              </a>
            </div>
          ) : null}
        </div>

        {!dbConfigured ? (
          <Card className="p-7 shadow-stamp-soft">
            <p className="mb-2 text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              Setup required
            </p>
            <h2 className="mb-2 text-2xl font-extrabold text-ink">
              Connect your Neon Postgres database
            </h2>
            <p className="mb-4 max-w-2xl text-[15px] leading-6 text-ink-body">
              Add your Neon connection string as{" "}
              <code className="rounded bg-paper-sunken px-1.5 py-0.5 font-mono text-xs">
                DATABASE_URL
              </code>{" "}
              in <code className="rounded bg-paper-sunken px-1.5 py-0.5 font-mono text-xs">.env.local</code>{" "}
              (or Vercel → Project Settings → Environment Variables). On the
              first signup or admin load, VectorSkills will automatically create
              the <code className="rounded bg-paper-sunken px-1.5 py-0.5 font-mono text-xs">students</code>{" "}
              table and waitlist position sequence.
            </p>
          </Card>
        ) : (
          <>
            {/* Summary strip */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total registered", value: counts.total, tone: "raised" as const },
                { label: "Waitlisted", value: counts.waitlisted, tone: "tint" as const },
                { label: "Invited", value: counts.invited, tone: "raised" as const },
                { label: "Enrolled", value: counts.enrolled, tone: "ink" as const },
              ].map((stat) => (
                <Card key={stat.label} tone={stat.tone} className="p-5">
                  <p
                    className={`mb-1 text-xs font-bold tracking-[0.1em] uppercase ${
                      stat.tone === "ink" ? "text-brand" : "text-brand-strong"
                    }`}
                  >
                    {stat.label}
                  </p>
                  <p
                    className={`text-3xl font-extrabold tracking-tight ${
                      stat.tone === "ink" ? "text-ink-inverse" : "text-ink"
                    }`}
                  >
                    {stat.value}
                  </p>
                </Card>
              ))}
            </div>

            {showAddForm ? (
              <Card className="mb-6 p-6">
                <h2 className="mb-4 text-lg font-extrabold text-ink">
                  Add student manually
                </h2>
                <form
                  onSubmit={handleAddStudent}
                  className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                >
                  <input
                    name="name"
                    required
                    placeholder="Full name"
                    className={inputClass}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Email address"
                    className={inputClass}
                  />
                  <input
                    name="college"
                    placeholder="College / company (optional)"
                    className={inputClass}
                  />
                  <select name="stage" defaultValue="Final year" className={inputClass}>
                    {STAGE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <select
                    name="track"
                    defaultValue="GenAI fundamentals"
                    className={inputClass}
                  >
                    {TRACK_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <select name="status" defaultValue="waitlisted" className={inputClass}>
                    {STUDENT_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input
                    name="notes"
                    placeholder="Internal notes (optional)"
                    className={`${inputClass} sm:col-span-2`}
                  />
                  <Button type="submit" size="sm" disabled={adding}>
                    {adding ? "Saving…" : "Save to Neon"}
                  </Button>
                </form>
              </Card>
            ) : null}

            {/* Filters */}
            <Card className="mb-6 p-4">
              <div className="grid gap-3 md:grid-cols-4">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, email, college, code…"
                  aria-label="Search students"
                  className={inputClass}
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by status"
                  className={inputClass}
                >
                  <option value="all">All statuses</option>
                  {STUDENT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s[0].toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
                <select
                  value={trackFilter}
                  onChange={(e) => setTrackFilter(e.target.value)}
                  aria-label="Filter by track"
                  className={inputClass}
                >
                  <option value="all">All tracks</option>
                  {TRACK_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  value={stageFilter}
                  onChange={(e) => setStageFilter(e.target.value)}
                  aria-label="Filter by stage"
                  className={inputClass}
                >
                  <option value="all">All stages</option>
                  {STAGE_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </Card>

            {feedback ? (
              <p
                role="alert"
                className="mb-4 rounded-xl border-2 border-alert bg-paper-raised px-4 py-3 text-sm font-semibold text-alert"
              >
                {feedback}
              </p>
            ) : null}

            {/* Table */}
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-ink bg-paper-sunken text-xs font-bold tracking-[0.06em] text-ink uppercase">
                      <th className="px-4 py-3.5">#</th>
                      <th className="px-4 py-3.5">Student</th>
                      <th className="px-4 py-3.5">Track &amp; Stage</th>
                      <th className="px-4 py-3.5">Referral</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Notes</th>
                      <th className="px-4 py-3.5">Joined</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td
                          colSpan={8}
                          className="px-6 py-12 text-center text-[15px] text-ink-muted"
                        >
                          {students.length === 0
                            ? "No students registered yet. Submissions from /waitlist will appear here."
                            : "No registrations match your current filters."}
                        </td>
                      </tr>
                    ) : (
                      filtered.map((student) => (
                        <tr
                          key={student.id}
                          className="border-b border-line align-top last:border-0 hover:bg-paper-sunken/40"
                        >
                          <td className="px-4 py-3.5 font-extrabold text-brand-strong">
                            #{student.position}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-ink">{student.name}</p>
                              {student.authProvider !== "waitlist" ? (
                                <span className="rounded-full bg-paper-sunken px-2 py-0.5 text-[10px] font-bold uppercase text-ink-muted">
                                  {student.authProvider}
                                </span>
                              ) : null}
                            </div>
                            <p className="text-xs text-ink-muted">{student.email}</p>
                            {student.college ? (
                              <p className="mt-0.5 text-xs text-ink-body">
                                {student.college}
                              </p>
                            ) : null}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-semibold text-ink">
                              {student.track || "—"}
                            </p>
                            <p className="text-xs text-ink-muted">
                              {student.stage || "—"}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <code className="rounded bg-paper-sunken px-2 py-0.5 font-mono text-xs font-bold text-ink">
                              {student.referralCode}
                            </code>
                            {student.referralCount > 0 ? (
                              <p className="mt-1 text-xs font-semibold text-success">
                                {student.referralCount} referred
                              </p>
                            ) : null}
                            {student.referredBy ? (
                              <p className="mt-0.5 text-xs text-ink-muted">
                                via {student.referredBy}
                              </p>
                            ) : null}
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              aria-label={`Status for ${student.name}`}
                              value={student.status}
                              disabled={savingId === student.id}
                              onChange={(e) =>
                                handleStatusChange(
                                  student.id,
                                  e.target.value as StudentStatus,
                                )
                              }
                              className={`rounded-full border px-2.5 py-1 text-xs font-bold uppercase ${STATUS_STYLES[student.status]}`}
                            >
                              {STUDENT_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="min-w-[200px] px-4 py-3.5">
                            {editingNotesId === student.id ? (
                              <div className="flex flex-col gap-1.5">
                                <input
                                  type="text"
                                  value={notesDraft}
                                  onChange={(e) => setNotesDraft(e.target.value)}
                                  placeholder="Add mentor / batch note…"
                                  className="rounded-lg border border-ink bg-paper px-2.5 py-1 text-xs text-ink"
                                />
                                <div className="flex gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleSaveNotes(student.id)}
                                    disabled={savingId === student.id}
                                    className="text-xs font-bold text-brand-strong hover:underline"
                                  >
                                    Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setEditingNotesId(null)}
                                    className="text-xs text-ink-muted hover:text-ink"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNotesId(student.id);
                                  setNotesDraft(student.notes);
                                }}
                                className="text-left text-xs text-ink-body hover:text-ink"
                              >
                                {student.notes ? (
                                  student.notes
                                ) : (
                                  <span className="text-ink-muted underline-offset-2 hover:underline">
                                    + Add note
                                  </span>
                                )}
                              </button>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-xs whitespace-nowrap text-ink-muted">
                            {new Date(student.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            {confirmDeleteId === student.id ? (
                              <span className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleDelete(student.id)}
                                  disabled={savingId === student.id}
                                  className="text-xs font-bold text-alert hover:underline"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="text-xs text-ink-muted hover:text-ink"
                                >
                                  Cancel
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(student.id)}
                                className="text-xs font-semibold text-ink-muted hover:text-alert"
                              >
                                Remove
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
