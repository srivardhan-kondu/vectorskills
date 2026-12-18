import type { Metadata } from "next";
import Link from "next/link";
import { AppHeader } from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Primitives";
import { Scribble } from "@/components/ui/Primitives";
import { projects } from "@/lib/content";
import { lesson, statusLabels, statusStyles, upNext } from "@/lib/dashboard";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "My learning" };

const toneClasses = {
  brand: "border-brand-strong text-brand-strong",
  muted: "border-ink-muted text-ink-muted",
  alert: "border-alert text-alert",
  success: "border-success text-success",
} as const;

export default function DashboardPage() {
  const shipped = projects.filter((p) => p.status === "shipped").length;

  return (
    <div className="min-h-screen bg-paper-sunken">
      <AppHeader current="My learning" />

      <main className="mx-auto flex max-w-7xl flex-wrap items-start gap-6 px-6 py-8">
        <div className="min-w-0 flex-[999_1_620px]">
          <h1 className="mb-1.5 text-4xl leading-tight font-extrabold">
            Welcome back, [FIRST NAME].
          </h1>
          <p className="mb-6 text-base text-ink-muted">
            You&apos;re [N] lessons from finishing week 3. Demo day is in [N]
            weeks.
          </p>

          {/* Continue ------------------------------------------- */}
          <section className="mb-6 flex flex-wrap items-center gap-7 rounded-card border-2 border-ink bg-ink p-7">
            <div className="min-w-0 flex-[999_1_340px]">
              <p className="mb-2 text-xs font-bold tracking-[0.1em] text-brand uppercase">
                Continue · week 3
              </p>
              <h2 className="mb-2.5 text-[28px] leading-9 font-extrabold text-ink-inverse">
                {lesson.title}
              </h2>
              <p className="mb-4.5 text-[15px] text-ink-dim">
                {lesson.position} · 14 min left · picks up where you stopped
              </p>
              <div
                role="progressbar"
                aria-valuenow={lesson.courseProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Course progress"
                className="mb-4.5 h-2.5 max-w-[420px] overflow-hidden rounded-full bg-line-dark"
              >
                <div
                  className="h-full bg-brand"
                  style={{ width: `${lesson.courseProgress}%` }}
                />
              </div>
              <Button href={`/learn/${lesson.slug}`}>Resume lesson →</Button>
            </div>

            <div className="min-w-[200px] flex-[1_1_220px]">
              <p className="mb-3 text-xs font-bold tracking-[0.1em] text-ink-dim uppercase">
                This week&apos;s goal
              </p>
              <p className="mb-1.5 text-[34px] font-extrabold tracking-tight text-ink-inverse">
                3 / {site.course.hoursPerWeek} hrs
              </p>
              <p className="text-sm leading-5 text-ink-dim">
                One more hour keeps your streak and lands you on schedule for the
                capstone.
              </p>
            </div>
          </section>

          {/* Up next -------------------------------------------- */}
          <Card className="mb-6 p-6">
            <h2 className="mb-4.5 text-xl font-extrabold">Up next</h2>
            <ul>
              {upNext.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center gap-4 border-b border-line py-3.5 last:border-0"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-brand-tint text-[13px] font-extrabold text-ink">
                    {item.key}
                  </span>
                  <span className="min-w-0 grow">
                    <span className="block text-base leading-6 font-bold text-ink">
                      {item.title}
                    </span>
                    <span className="block text-sm text-ink-muted">{item.meta}</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-bold tracking-[0.06em] uppercase ${toneClasses[item.tone]}`}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4.5">
              <Link
                href="/courses/ai-builder-track#curriculum"
                className="text-[15px] font-bold text-brand-strong"
              >
                See the whole plan →
              </Link>
            </p>
          </Card>

          {/* Portfolio ------------------------------------------ */}
          <Card id="projects" className="scroll-mt-24 p-6">
            <div className="mb-4.5 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-extrabold">Your portfolio</h2>
              <span className="text-sm text-ink-muted">
                {shipped} of {projects.length} shipped
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => {
                const status = project.status ?? "locked";
                return (
                  <article
                    key={project.no}
                    className="flex flex-col gap-2.5 rounded-2xl border-2 border-line bg-paper p-4.5"
                  >
                    <span className="text-[11px] font-bold tracking-[0.1em] text-ink-muted uppercase">
                      {project.no}
                    </span>
                    <p className="grow text-[15px] leading-5 font-bold text-ink">
                      {project.title}
                    </p>
                    <span
                      className={`self-start rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[status]}`}
                    >
                      {statusLabels[status]}
                    </span>
                  </article>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right rail -------------------------------------------- */}
        <aside className="min-w-[300px] flex-[1_1_320px]">
          <Card className="mb-5 p-6 text-center">
            <p className="mb-4 text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              {site.cohort.label} progress
            </p>
            <svg
              viewBox="0 0 150 150"
              className="mx-auto mb-4 block h-[150px] w-[150px]"
              role="img"
              aria-label={`${lesson.courseProgress} percent of the course complete`}
            >
              <circle cx="75" cy="75" r="62" fill="none" stroke="#F6EFE7" strokeWidth="16" />
              <circle
                cx="75"
                cy="75"
                r="62"
                fill="none"
                stroke="#F87000"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${(389 * lesson.courseProgress) / 100} 389`}
                transform="rotate(-90 75 75)"
              />
              <text x="75" y="80" textAnchor="middle" className="fill-ink text-[34px] font-extrabold">
                {lesson.courseProgress}%
              </text>
              <text x="75" y="101" textAnchor="middle" className="fill-ink-muted text-[13px] font-semibold">
                week 3 of {site.course.weeks}
              </text>
            </svg>
            <p className="text-sm leading-5 text-ink-muted">
              You&apos;re [N] days ahead of the cohort average. Keep it up.
            </p>
          </Card>

          <Card id="cohort" className="mb-5 scroll-mt-24 p-6">
            <p className="mb-3.5 text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              Next live session
            </p>
            <p className="mb-1.5 text-[19px] leading-6 font-extrabold text-ink">
              Retrieval, debugged live
            </p>
            <p className="mb-4 text-[15px] text-ink-muted">
              [DAY] · {site.mentor.sessionTime} · with {site.mentor.name}
            </p>
            <p className="mb-4.5 rounded-xl bg-brand-tint px-3.5 py-3 text-sm leading-[22px] text-ink-body">
              Bring a broken retriever. We fix three of them on the call.
            </p>
            <Button href={`/learn/${lesson.slug}`} variant="secondary" fullWidth size="sm">
              Add to calendar
            </Button>
          </Card>

          <Card tone="tint" className="p-6">
            <p className="mb-3.5 text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              Mentor review
            </p>
            <p className="mb-3 text-base leading-6 font-bold text-ink">
              Project 02 is waiting on your fixes
            </p>
            <p className="mb-4.5 text-[15px] leading-6 text-ink-body">
              {site.mentor.name} left 4 comments — mostly about chunk size and one
              missing README.
            </p>
            <Button href={`/learn/${lesson.slug}`} fullWidth size="sm">
              Open review
            </Button>
            <p className="mt-3.5 text-center">
              <Scribble size="sm">20 minutes, tops</Scribble>
            </p>
          </Card>
        </aside>
      </main>
    </div>
  );
}
