import { Button } from "@/components/ui/Button";
import { Card, SectionLabel } from "@/components/ui/Primitives";
import { weeks } from "@/lib/content";

export function WeekGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-10 flex flex-wrap items-end gap-7">
        <div className="min-w-0 flex-[999_1_520px]">
          <SectionLabel>The 8 weeks</SectionLabel>
          <h2 className="text-4xl leading-tight font-extrabold lg:text-[46px]">
            Week by week, nothing hidden
          </h2>
        </div>
        <Button href="/courses/ai-builder-track#curriculum" variant="secondary" size="sm">
          Full syllabus
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {weeks.map((week) => (
          <Card key={week.key} className="flex flex-col gap-2.5 p-5">
            <span className="text-xs font-bold tracking-[0.1em] text-brand-strong uppercase">
              {week.key}
            </span>
            <h3 className="text-lg leading-6 font-extrabold">{week.title}</h3>
            <p className="text-sm leading-[22px] text-ink-muted">{week.summary}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
