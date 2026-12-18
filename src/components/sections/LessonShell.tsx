"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/Icons";
import { AnimatedProgressBar } from "@/components/ui/Motion";
import { LessonTabs } from "@/components/sections/LessonTabs";
import { lesson } from "@/lib/dashboard";
import { site } from "@/lib/site";

export function LessonShell({ initials }: { initials?: string }) {
  const [completed, setCompleted] = useState(false);

  const doneCount = completed ? 3 : 2;
  const headerProgress = completed ? lesson.courseProgress + 4 : lesson.courseProgress;

  return (
    <div className="min-h-screen bg-paper">
      <header className="flex flex-wrap items-center gap-6 bg-ink px-7 py-3.5">
        <Link href="/dashboard" className="text-[15px] font-semibold text-ink-dim">
          ← My learning
        </Link>
        <p className="min-w-0 grow text-[15px] font-bold text-ink-inverse">
          {lesson.week} · {lesson.position}
        </p>
        <div className="flex items-center gap-3.5">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-line-dark">
            <AnimatedProgressBar value={headerProgress} />
          </div>
          <span className="text-[13px] tabular-nums text-ink-dim">
            {headerProgress}%
          </span>
          {initials ? (
            <Link
              href="/profile"
              aria-label="My profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-paper bg-brand text-xs font-extrabold text-ink no-underline"
            >
              {initials}
            </Link>
          ) : null}
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-wrap items-start">
        <main className="min-w-0 flex-[999_1_720px] p-7">
          {/* Player ------------------------------------------- */}
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-card border-2 border-ink bg-[#181d22]">
            <button
              type="button"
              aria-label="Play the lesson video"
              className="relative z-10 flex h-[86px] w-[86px] items-center justify-center rounded-full border-2 border-ink bg-brand shadow-stamp transition-[transform,box-shadow] duration-[80ms] ease-out hover:-translate-y-0.5 hover:shadow-stamp-lg active:translate-y-1 active:shadow-none"
            >
              <PlayIcon className="h-7 w-7 text-ink" />
            </button>

            <div className="absolute inset-x-0 bottom-0 z-10 bg-ink px-5.5 py-4.5">
              <div className="relative mb-3 h-1.5 rounded-full bg-line-dark">
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${lesson.progress}%` }}
                />
                <span
                  className="absolute -top-[5px] h-4 w-4 rounded-full border-2 border-paper bg-brand"
                  style={{ left: `${lesson.progress}%` }}
                />
              </div>
              <div className="flex justify-between gap-4 text-[13px] text-ink-dim">
                <span>
                  {lesson.elapsed} / {lesson.duration}
                </span>
                <span>1.25× · CC · HD</span>
              </div>
            </div>
          </div>

          <h1 className="mt-6.5 mb-2.5 text-[34px] leading-10 font-extrabold">
            {lesson.title}
          </h1>
          <p className="mb-5.5 max-w-[680px] text-base leading-7 text-ink-muted">
            {lesson.summary}
          </p>

          <LessonTabs />

          <div className="mt-8.5 flex flex-wrap gap-3 border-t border-line pt-6">
            <Button variant="secondary" size="sm">
              ← Previous lesson
            </Button>
            <Button
              size="sm"
              onClick={() => setCompleted((prev) => !prev)}
              aria-pressed={completed}
            >
              {completed ? "Lesson completed ✓" : "Mark complete & continue →"}
            </Button>
          </div>
        </main>

        {/* Outline ----------------------------------------------- */}
        <aside className="min-w-[300px] flex-[1_1_340px] p-7 lg:pl-0">
          <div className="rounded-card border-2 border-ink bg-paper-raised p-6">
            <p className="mb-1 text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              {lesson.week}
            </p>
            <p className="mb-5 text-sm text-ink-muted">
              {doneCount} of 5 done · about {completed ? "44 min" : "1 hr 10"} left
            </p>

            <ol>
              {lesson.outline.map((item) => {
                const isDone =
                  item.state === "done" || (item.state === "current" && completed);
                const isCurrent = item.state === "current" && !completed;
                const justCompleted = item.state === "current" && completed;

                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-3.5 border-b border-[#f0eae2] py-3 last:border-0"
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ease-out ${
                        isDone
                          ? "border-success bg-success"
                          : isCurrent
                            ? "border-ink bg-brand"
                            : "border-line-strong bg-paper-raised"
                      }`}
                    >
                      {isDone ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          strokeWidth={4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-3 w-3 stroke-white"
                        >
                          <path
                            d="m4 12.5 5 5L20 6.5"
                            className={justCompleted ? "check-draw-path" : undefined}
                          />
                        </svg>
                      ) : null}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-[15px] leading-[22px] ${
                          isCurrent
                            ? "font-bold text-ink"
                            : "font-semibold text-ink-muted"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block text-[13px] text-ink-muted">
                        {justCompleted ? "Video · 26 min · done" : item.meta}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <Link
              href="/courses/ai-builder-track#curriculum"
              className="mt-4.5 block text-[15px] font-bold text-brand-strong"
            >
              Jump to week 4 →
            </Link>
          </div>

          <div className="mt-5 rounded-card bg-ink p-5.5">
            <p className="mb-2 text-xs font-bold tracking-[0.1em] text-brand uppercase">
              Stuck?
            </p>
            <p className="mb-4 text-[15px] leading-6 text-ink-soft">
              Office hours are [DAY] at {site.mentor.sessionTime}, and the cohort
              channel is usually faster.
            </p>
            <Button href="/dashboard" fullWidth size="sm">
              Open cohort channel
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
