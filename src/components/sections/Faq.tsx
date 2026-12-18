"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function Faq({ heading = "The questions you were going to ask anyway" }) {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-paper-sunken px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-9 text-center text-4xl leading-tight font-extrabold lg:text-[46px]">
          {heading}
        </h2>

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
                      className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-brand text-xl leading-none font-extrabold text-ink"
                    >
                      {isOpen ? "–" : "+"}
                    </span>
                  </button>
                </dt>
                <dd
                  id={`faq-panel-${i}`}
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!isOpen}
                  className="max-w-[680px] pb-6 text-base leading-7 text-ink-body"
                >
                  {faq.a}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
