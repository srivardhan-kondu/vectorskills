"use client";

import { useState } from "react";
import { Reveal, SwooshUnderline } from "@/components/ui/Motion";
import { faqs } from "@/lib/content";

export function Faq({ heading = "The questions you were going to ask anyway" }) {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-paper-sunken px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-9 text-center">
          <h2 className="text-4xl leading-tight font-extrabold lg:text-[46px]">
            {heading}
          </h2>
          <SwooshUnderline className="mx-auto" />
        </Reveal>

        <dl>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q} className="border-b border-line-strong">
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 py-5.5 text-left"
                  >
                    <span className="text-lg leading-7 font-bold text-ink">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-brand text-ink"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5"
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
                  </button>
                </dt>
                <dd
                  id={`faq-panel-${i}`}
                  aria-labelledby={`faq-button-${i}`}
                  inert={!isOpen}
                  className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[680px] pb-6 text-base leading-7 text-ink-body">
                      {faq.a}
                    </p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
