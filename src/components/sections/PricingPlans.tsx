"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Card } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

const selfFeatures = [
  "All recordings, forever",
  "6 project briefs + starter repos",
  "API credits included",
  "Verifiable certificate",
];

const liveFeatures = [
  "Everything in self-paced",
  "Live sessions twice a week",
  "Private cohort channel",
  "Two mentor reviews",
  "Demo day + placement prep",
  "One free cohort roll-over",
];

const collegeFeatures = [
  "Live cohort for the whole batch",
  "Faculty dashboard & reporting",
  "On-campus or online kickoff",
  "Invoice, MoU and GST handled",
];

export function PricingPlans() {
  const [emi, setEmi] = useState(false);

  const selfPrice = emi
    ? site.pricing.selfPaced.emi
    : site.pricing.selfPaced.oneTime;
  const livePrice = emi
    ? site.pricing.liveCohort.emi
    : site.pricing.liveCohort.oneTime;
  const selfNote = emi
    ? `× ${site.pricing.emiMonths} months · 0% interest`
    : "one payment · lifetime access";
  const liveNote = emi
    ? `× ${site.pricing.emiMonths} months · 0% interest · founder price`
    : `one payment · founder price, ${site.cohort.label} only`;

  return (
    <>
      <div className="flex justify-center pb-8">
        <div
          role="group"
          aria-label="Billing option"
          className="inline-flex rounded-full border-2 border-ink bg-paper-sunken p-1.5"
        >
          {[
            { label: "Pay once", value: false },
            { label: "No-cost EMI", value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={emi === opt.value}
              onClick={() => setEmi(opt.value)}
              className={`rounded-full px-5.5 py-2.5 text-[15px] font-bold transition-colors ${
                emi === opt.value ? "bg-brand text-ink" : "text-ink-muted"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-6 px-6 pb-20 lg:grid-cols-3">
        {/* Self-paced ------------------------------------------- */}
        <Card className="p-8">
          <h2 className="mb-1.5 text-[21px] font-extrabold">Self-paced</h2>
          <p className="mb-5 min-h-12 text-[15px] leading-6 text-ink-muted">
            Every recording, project brief and starter repo. You set the pace.
          </p>
          <p className="mb-0.5 text-[38px] font-extrabold tracking-tight text-ink">
            {selfPrice}
          </p>
          <p className="mb-6 text-sm text-ink-muted">{selfNote}</p>
          <Button href="/waitlist" variant="secondary" fullWidth className="mb-5">
            Start self-paced
          </Button>
          <FeatureList items={selfFeatures} />
        </Card>

        {/* Live cohort ------------------------------------------ */}
        <div className="relative rounded-card border-2 border-ink bg-ink p-8 shadow-stamp-brand">
          <span className="absolute -top-3.5 left-8 rounded-full border-2 border-ink bg-brand px-3.5 py-1 text-xs font-bold tracking-[0.06em] text-ink uppercase">
            Founder seats
          </span>
          <h2 className="mb-1.5 text-[21px] font-extrabold text-ink-inverse">
            Live cohort
          </h2>
          <p className="mb-5 min-h-12 text-[15px] leading-6 text-ink-soft">
            Live sessions, a cohort channel, mentor review and placement prep.
          </p>
          <p className="mb-0.5 text-[38px] font-extrabold tracking-tight text-ink-inverse">
            {livePrice}
          </p>
          <p className="mb-6 text-sm text-ink-dim">{liveNote}</p>
          <Button href="/waitlist" fullWidth className="mb-5">
            Reserve my seat
          </Button>
          <FeatureList items={liveFeatures} onInk />
        </div>

        {/* College batch ---------------------------------------- */}
        <Card id="colleges" tone="tint" className="scroll-mt-24 p-8">
          <h2 className="mb-1.5 text-[21px] font-extrabold">College batch</h2>
          <p className="mb-5 min-h-12 text-[15px] leading-6 text-ink-muted">
            For departments and placement cells running a whole batch together.
          </p>
          <p className="mb-0.5 text-[38px] font-extrabold tracking-tight text-ink">
            Let&apos;s talk
          </p>
          <p className="mb-6 text-sm text-ink-muted">
            From {site.pricing.collegeMinSeats} students · invoice &amp; MoU
          </p>
          <Button href="/waitlist" variant="secondary" fullWidth className="mb-5">
            Book a call
          </Button>
          <FeatureList items={collegeFeatures} />
        </Card>
      </div>
    </>
  );
}

function FeatureList({ items, onInk = false }: { items: string[]; onInk?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <CheckIcon
            className={`mt-1 h-4 w-4 shrink-0 stroke-[3] ${
              onInk ? "stroke-[#3dd6a8]" : "stroke-success"
            }`}
          />
          <span
            className={`text-[15px] leading-[22px] ${
              onInk ? "text-ink-soft" : "text-ink-body"
            }`}
          >
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
