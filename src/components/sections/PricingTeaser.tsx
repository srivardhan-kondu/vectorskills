import { Button } from "@/components/ui/Button";
import { Reveal, SwooshUnderline } from "@/components/ui/Motion";
import { Card, SectionLabel } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function PricingTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-6 pb-24">
      <Reveal className="mb-11 text-center">
        <SectionLabel>Pricing</SectionLabel>
        <h2 className="mb-3 text-4xl leading-tight font-extrabold lg:text-[46px]">
          Student pricing, no asterisks
        </h2>
        <SwooshUnderline className="mx-auto mb-3" />
        <p className="text-[17px] leading-7 text-ink-muted">
          Batch 01 is live cohort only — one payment or EMI, same course either way.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        <div className="relative rounded-card border-2 border-ink bg-ink p-8">
          <span className="absolute -top-3.5 right-6 rounded-full border-2 border-ink bg-brand px-3.5 py-1 text-xs font-bold text-ink">
            BATCH 01 · LIVE
          </span>
          <h3 className="mb-1.5 text-[22px] font-extrabold text-ink-inverse">
            Live cohort
          </h3>
          <p className="mb-4 text-[15px] leading-6 text-ink-soft">
            All 8 weeks live + recorded, mentor reviews, cohort channel and a
            placement-prep week.
          </p>
          <p className="mb-1 flex flex-wrap items-baseline gap-2.5 text-[40px] font-extrabold tracking-tight text-ink-inverse">
            <span>{site.pricing.liveCohort.oneTime}</span>
            <span className="text-lg font-semibold text-ink-dim line-through">
              {site.pricing.liveCohort.regular}
            </span>
          </p>
          <p className="mb-5 text-sm font-semibold text-ink-dim">
            First cohort founder price · or {site.pricing.liveCohort.emi} ×{" "}
            {site.pricing.emiMonths}
          </p>
          <Button href="/pricing" fullWidth>
            Reserve my seat
          </Button>
        </div>

        <Card tone="tint" className="p-8">
          <h3 className="mb-1.5 text-[22px] font-extrabold">College batch</h3>
          <p className="mb-4 text-[15px] leading-6 text-ink-muted">
            Running Cohort 01 for a department or placement cell? Target batch of{" "}
            {site.cohort.seatsTarget}, up to {site.cohort.seatsTotal} seats.
          </p>
          <p className="mb-5 text-[40px] font-extrabold tracking-tight text-ink">
            Let&apos;s talk
          </p>
          <Button href="/pricing#colleges" variant="secondary" fullWidth>
            For colleges
          </Button>
        </Card>
      </div>
    </section>
  );
}
