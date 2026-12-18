import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal, SwooshUnderline } from "@/components/ui/Motion";
import {
  Card,
  CheckRow,
  CrossRow,
  Pill,
  Scribble,
  SectionLabel,
} from "@/components/ui/Primitives";
import { CourseTabs } from "@/components/sections/CourseTabs";
import { forYou, included, notForYou } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The AI Builder Track",
  description:
    "Eight weeks from “I've used ChatGPT” to six deployed AI projects, a reviewed capstone and a portfolio that answers the only interview question that matters.",
};

export default function CoursePage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero -------------------------------------------------- */}
        <section className="bg-ink px-6 pt-14 pb-18">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-12">
            <div className="min-w-0 flex-[999_1_560px]">
              <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-dim">
                <Link href="/" className="text-ink-dim hover:text-ink-inverse">
                  Home
                </Link>{" "}
                ›{" "}
                <Link
                  href="/courses/ai-builder-track"
                  className="text-ink-dim hover:text-ink-inverse"
                >
                  Courses
                </Link>{" "}
                › <span className="text-ink-inverse">AI Builder Track</span>
              </nav>

              <div className="mb-5 flex flex-wrap gap-2.5">
                <Pill tone="brand">{site.cohort.label}</Pill>
                <Pill tone="outline-dark">Beginner friendly</Pill>
                <Pill tone="outline-dark">{site.course.format}</Pill>
              </div>

              <h1 className="mb-5 text-5xl leading-[1.05] font-extrabold text-ink-inverse lg:text-[58px]">
                The AI Builder Track
              </h1>

              <p className="mb-7 max-w-[600px] text-lg leading-8 text-ink-soft">
                Eight weeks that take you from &ldquo;I&apos;ve used
                ChatGPT&rdquo; to six deployed AI projects, a reviewed capstone
                and a portfolio that answers the only interview question that
                matters:{" "}
                <strong className="font-bold text-ink-inverse">
                  what have you built?
                </strong>
              </p>

              <dl className="flex flex-wrap gap-9">
                {[
                  ["Duration", `${site.course.weeks} weeks`],
                  ["Effort", `${site.course.hoursPerWeek} hrs / week`],
                  ["Format", site.course.format],
                  ["Starts", site.cohort.startDate],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="mb-0.5 text-[13px] text-ink-dim">{label}</dt>
                    <dd className="text-lg font-bold text-ink-inverse">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Enrol card ---------------------------------------- */}
            <div className="min-w-[300px] flex-[1_1_340px]">
              <Card className="p-6">
                <p className="mb-1 text-[13px] font-bold tracking-[0.08em] text-brand-strong uppercase">
                  First cohort price
                </p>
                <p className="mb-1 flex flex-wrap items-baseline gap-2.5 text-[42px] font-extrabold tracking-tight text-ink">
                  <span>{site.pricing.liveCohort.oneTime}</span>
                  <span className="text-lg font-semibold text-ink-muted line-through">
                    {site.pricing.liveCohort.regular}
                  </span>
                </p>
                <p className="mb-5 text-[15px] text-ink-muted">
                  or {site.pricing.liveCohort.emi} × {site.pricing.emiMonths} ·
                  no-cost EMI
                </p>

                <Button href="/pricing" fullWidth className="mb-2.5">
                  Reserve my seat
                </Button>
                <Button href="/waitlist" variant="secondary" fullWidth size="sm">
                  Download the syllabus
                </Button>

                <hr className="my-6 border-line" />

                <p className="mb-3.5 text-[13px] font-bold tracking-[0.08em] text-ink uppercase">
                  What&apos;s included
                </p>
                <ul className="flex flex-col gap-2.5">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 stroke-success stroke-[3]" />
                      <span className="text-[15px] leading-[22px] text-ink-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[13px] leading-5 text-ink-muted">
                  Target batch of {site.cohort.seatsTarget} (up to{" "}
                  {site.cohort.seatsTotal} seats) · closes {site.cohort.closesOn}
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Fit / not fit ----------------------------------------- */}
        <section className="mx-auto max-w-5xl px-6 py-18">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-7">
              <h2 className="mb-4.5 text-2xl font-extrabold">
                This is for you if…
              </h2>
              <ul className="flex flex-col gap-3.5">
                {forYou.map((line) => (
                  <CheckRow key={line} title={line} />
                ))}
              </ul>
            </Card>

            <Card tone="sunken" className="p-7">
              <h2 className="mb-4.5 text-2xl font-extrabold">Skip it if…</h2>
              <ul className="flex flex-col gap-3.5">
                {notForYou.map((line) => (
                  <CrossRow key={line}>{line}</CrossRow>
                ))}
              </ul>
              <p className="mt-5">
                <Scribble>
                  we&apos;d rather you didn&apos;t pay than didn&apos;t finish
                </Scribble>
              </p>
            </Card>
          </div>
        </section>

        <CourseTabs />

        {/* Certificate ------------------------------------------- */}
        <section className="bg-paper-sunken px-6 py-20">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-12">
            <div className="min-w-0 flex-[999_1_460px]">
              <Reveal>
                <SectionLabel>At the end</SectionLabel>
                <h2 className="mb-4 text-4xl leading-tight font-extrabold">
                  A certificate that links to the work
                </h2>
                <SwooshUnderline className="mb-4" />
              </Reveal>
              <p className="mb-6 max-w-[520px] text-[17px] leading-7 text-ink-body">
                Anyone who opens it sees the six projects, the capstone case study
                and the mentor review — not just your name in a serif font.
              </p>
              <Button href="/dashboard" variant="secondary" size="sm">
                See a sample certificate
              </Button>
            </div>

            <div className="min-w-[320px] flex-[1_1_380px]">
              <div className="rounded-card border-2 border-ink bg-paper p-7 shadow-stamp-soft">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <Image
                    src="/mark.png"
                    alt=""
                    width={480}
                    height={533}
                    className="h-12 w-auto"
                  />
                  <span className="rounded-full border border-success px-2.5 py-1 text-[11px] font-bold tracking-[0.1em] text-success uppercase">
                    Verified
                  </span>
                </div>
                <p className="mb-1 text-[13px] text-ink-muted">
                  Certificate of completion
                </p>
                <p className="mb-1 text-[26px] leading-8 font-extrabold text-ink">
                  [STUDENT NAME]
                </p>
                <p className="mb-5 text-[15px] text-ink-body">
                  AI Builder Track · {site.cohort.label} ·{" "}
                  {site.cohort.launchMonth}
                </p>
                <p className="text-[13px] text-ink-muted">
                  {site.course.projects} projects shipped · capstone reviewed by{" "}
                  {site.mentor.name}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky-feel CTA band ---------------------------------- */}
        <section className="bg-brand px-6 py-13">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-7">
            <div className="min-w-0">
              <p className="mb-1.5 text-[28px] leading-9 font-extrabold tracking-tight text-ink">
                Seats for {site.cohort.label} close on {site.cohort.closesOn}.
              </p>
              <p className="text-base text-ink/80">
                {site.pricing.liveCohort.oneTime} · no-cost EMI · roll over to the
                next cohort once, free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/pricing" variant="dark">
                Reserve my seat
              </Button>
              <Button href="/waitlist" variant="secondary">
                Ask a question
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
