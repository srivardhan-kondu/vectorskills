import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, Pill, Scribble } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl flex-wrap items-center gap-14 px-6 pt-16 pb-20">
      <div className="min-w-0 flex-[999_1_520px]">
        <Pill tone="outline" className="mb-6 bg-brand-tint">
          <span className="block h-2 w-2 rounded-full bg-brand" />
          For final-year students &amp; fresh grads
        </Pill>

        <h1 className="mb-5 text-5xl leading-[1.02] font-extrabold sm:text-6xl lg:text-[66px]">
          Don&apos;t just learn AI.
          <br />
          <span className="marker">Ship something</span> with it.
        </h1>

        <p className="mb-3.5 max-w-[540px] text-lg leading-8 text-ink-body">
          Practical, hands-on AI learning to build, automate and solve real-world
          problems — the kind of work that fills a portfolio, not a certificate
          folder.
        </p>

        <p className="mb-8 max-w-[540px] text-base leading-7 text-ink-muted">
          {site.course.weeks} weeks · {site.course.projects} projects you actually
          deploy · {site.course.hoursPerWeek} hours a week · live cohort with
          recordings.
        </p>

        <div className="mb-6 flex flex-wrap gap-3.5">
          <Button href="/waitlist">Join the waitlist — free</Button>
          <Button href="/courses/ai-builder-track" variant="secondary">
            See the {site.course.weeks}-week plan
          </Button>
        </div>

        <p className="text-sm text-ink-muted">
          No CS degree needed for Track 1 · Python basics taught in week 0 ·
          Mentor review on every project
        </p>
      </div>

      <div className="relative min-w-[300px] flex-[1_1_420px]">
        <div className="rounded-panel border-2 border-ink bg-brand-tint px-6 pt-6">
          <Image
            src="/student-hero.png"
            alt="A student building with AI on a laptop"
            width={559}
            height={515}
            priority
            className="h-auto w-full"
          />
        </div>

        <Card className="hero-float-card absolute bottom-12 -left-5 hidden max-w-[250px] p-4 shadow-[0_10px_24px_rgba(20,24,27,0.12)] sm:block">
          <p className="mb-1 text-[11px] font-bold tracking-[0.1em] text-brand-strong uppercase">
            Project 03 · shipped
          </p>
          <p className="text-[15px] leading-[21px] font-bold text-ink">
            Resume → JD matcher, live on your GitHub
          </p>
        </Card>

        <Scribble size="lg" className="absolute -top-4 right-0 rotate-[-6deg]">
          build week 1 →
        </Scribble>
      </div>
    </section>
  );
}
