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
          One payment or EMI. Same course either way.
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
        <Card className="p-8">
          <h3 className="mb-1.5 text-[22px] font-extrabold">Self-paced</h3>
          <p className="mb-4 text-[15px] leading-6 text-ink-muted">
            All recordings, projects and templates. Learn on your own clock.
          </p>
          <p className="mb-5 text-[40px] font-extrabold tracking-tight text-ink">
            {site.pricing.selfPaced.oneTime}
          </p>
          <Button href="/pricing" variant="secondary" fullWidth>
            Choose self-paced
          </Button>
        </Card>

        <div className="relative rounded-card border-2 border-ink bg-ink p-8">
          <span className="absolute -top-3.5 right-6 rounded-full border-2 border-ink bg-brand px-3.5 py-1 text-xs font-bold text-ink">
            MOST PICKED
          </span>
          <h3 className="mb-1.5 text-[22px] font-extrabold text-ink-inverse">
            Live cohort
          </h3>
          <p className="mb-4 text-[15px] leading-6 text-ink-soft">
            Everything above, plus live sessions, mentor review and a
            placement-prep week.
          </p>
          <p className="mb-5 text-[40px] font-extrabold tracking-tight text-ink-inverse">
            {site.pricing.liveCohort.oneTime}
            <span className="text-[15px] font-semibold text-ink-dim">
              {" "}
              or {site.pricing.liveCohort.emi}
            </span>
          </p>
          <Button href="/pricing" fullWidth>
            Reserve my seat
          </Button>
        </div>
      </div>
    </section>
  );
}
