"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";
import { projects, tools, weeks } from "@/lib/content";

const TABS = ["Curriculum", "Projects", "Tools & setup"] as const;

export function CourseTabs() {
  const [tab, setTab] = useState(0);
  const [openWeek, setOpenWeek] = useState(1);

  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum" className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-20">
        <div
          role="tablist"
          aria-label="Course details"
          className="mb-9 flex flex-wrap gap-8 border-b border-line-strong"
        >
          {TABS.map((label, i) => {
            const active = tab === i;
            return (
              <button
                key={label}
                role="tab"
                id={`tab-${i}`}
                aria-selected={active}
                aria-controls={`panel-${i}`}
                onClick={() => setTab(i)}
                className={`relative py-3.5 text-base font-bold transition-colors duration-150 ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {label}
                {active ? (
                  <motion.span
                    layoutId="course-tab-underline"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    className="absolute inset-x-0 -bottom-px h-[3px] bg-brand"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {tab === 0 ? (
            <motion.div
              key="panel-0"
              role="tabpanel"
              id="panel-0"
              aria-labelledby="tab-0"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              {weeks.map((week, i) => {
                const isOpen = openWeek === i;
                return (
                  <div key={week.key} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpenWeek(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`week-${i}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="flex min-w-0 items-center gap-4.5">
                        <span className="w-16 shrink-0 text-xs font-bold tracking-[0.08em] text-brand-strong uppercase">
                          {week.key}
                        </span>
                        <span className="text-[19px] leading-7 font-bold text-ink">
                          {week.title}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-4">
                        <span className="text-sm text-ink-muted">{week.length}</span>
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-brand-tint text-ink"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.5}
                            strokeLinecap="round"
                          >
                            <line
                              x1="2.5"
                              y1="8"
                              x2="13.5"
                              y2="8"
                              className="origin-center transition-transform duration-200 ease-out"
                              style={{
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                              }}
                            />
                            <line
                              x1="8"
                              y1="2.5"
                              x2="8"
                              y2="13.5"
                              className="origin-center transition-[transform,opacity] duration-200 ease-out"
                              style={{
                                transform: isOpen
                                  ? "rotate(135deg) scaleY(0)"
                                  : "rotate(0deg) scaleY(1)",
                                opacity: isOpen ? 0 : 1,
                              }}
                            />
                          </svg>
                        </span>
                      </span>
                    </button>

                    <div
                      id={`week-${i}`}
                      inert={!isOpen}
                      className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-6 pl-20">
                          <p className="mb-4 max-w-[720px] text-base leading-7 text-ink-body">
                            {week.summary}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {week.lessons.map((lesson) => (
                              <span
                                key={lesson}
                                className="rounded-lg bg-paper-sunken px-3 py-1.5 text-[13px] font-semibold text-ink"
                              >
                                {lesson}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : tab === 1 ? (
            <motion.div
              key="panel-1"
              role="tabpanel"
              id="panel-1"
              aria-labelledby="tab-1"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="grid gap-5 md:grid-cols-2"
            >
              {projects.map((project, i) => (
                <article
                  key={project.no}
                  className="flex items-start gap-5 rounded-card border-2 border-ink bg-paper-raised p-6"
                >
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-brand text-lg font-extrabold text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1.5 text-[19px] leading-6 font-extrabold">
                      {project.title}
                    </h3>
                    <p className="mb-2.5 text-[15px] leading-6 text-ink-muted">
                      {project.blurb}
                    </p>
                    <p className="text-[13px] font-bold text-brand-strong">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="panel-2"
              role="tabpanel"
              id="panel-2"
              aria-labelledby="tab-2"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <p className="mb-6 max-w-[680px] text-[17px] leading-7 text-ink-body">
                Everything is taught on tools with a free tier, and API credits for the
                course are included. Nothing here needs a GPU or a paid subscription of
                your own.
              </p>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border-2 border-ink bg-paper-raised px-4.5 py-2.5 text-[15px] font-bold text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
