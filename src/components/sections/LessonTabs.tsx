"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { lesson } from "@/lib/dashboard";

const TABS = ["Notes", "Code", "Q&A"] as const;

export function LessonTabs() {
  const [tab, setTab] = useState(0);

  return (
    <>
      <div
        role="tablist"
        aria-label="Lesson resources"
        className="mb-6 flex flex-wrap gap-6.5 border-b border-line"
      >
        {TABS.map((label, i) => (
          <button
            key={label}
            role="tab"
            id={`lesson-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`lesson-panel-${i}`}
            onClick={() => setTab(i)}
            className={`border-b-[3px] py-3 text-[15px] font-bold transition-colors ${
              tab === i
                ? "border-brand text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="lesson-panel-0"
        aria-labelledby="lesson-tab-0"
        hidden={tab !== 0}
        className="max-w-[700px]"
      >
        <h2 className="mb-3 text-xl font-extrabold">The three rules</h2>
        <ol className="mb-5.5">
          {lesson.notes.map((note, i) => (
            <li key={note} className="mb-4 flex gap-3.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-brand-soft text-[13px] font-extrabold text-ink">
                {i + 1}
              </span>
              <p className="text-base leading-7 text-ink-body">{note}</p>
            </li>
          ))}
        </ol>
        <div className="rounded-2xl border-2 border-ink bg-brand-tint px-5 py-4.5">
          <p className="text-[15px] leading-6 text-ink">
            <strong>Common trap:</strong> {lesson.trap}
          </p>
        </div>
      </div>

      <div
        role="tabpanel"
        id="lesson-panel-1"
        aria-labelledby="lesson-tab-1"
        hidden={tab !== 1}
        className="max-w-[700px]"
      >
        <pre className="overflow-x-auto rounded-2xl bg-ink p-5.5 font-mono text-sm leading-6 text-ink-inverse">
          {lesson.code}
        </pre>
        <p className="mt-4 text-[15px] leading-6 text-ink-muted">
          Starter repo:{" "}
          <span className="font-semibold text-brand-strong">
            github.com/vectorskills/week3-retrieval
          </span>{" "}
          — run{" "}
          <code className="rounded-md bg-paper-sunken px-1.5 py-0.5 font-mono">
            make dev
          </code>{" "}
          and you&apos;re in.
        </p>
      </div>

      <div
        role="tabpanel"
        id="lesson-panel-2"
        aria-labelledby="lesson-tab-2"
        hidden={tab !== 2}
        className="max-w-[700px]"
      >
        {lesson.qa.map((item) => (
          <div
            key={item.text}
            className="mb-3.5 rounded-2xl border-2 border-line bg-paper-raised px-5 py-4.5"
          >
            <p className="mb-2 text-[13px] font-bold text-brand-strong">
              {item.who} · {item.when}
            </p>
            <p className="text-base leading-6 text-ink-body">{item.text}</p>
          </div>
        ))}
        <Button variant="secondary" size="sm" className="mt-2">
          Ask the cohort
        </Button>
      </div>
    </>
  );
}
