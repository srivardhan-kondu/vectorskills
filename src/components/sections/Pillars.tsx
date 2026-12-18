import { Reveal, StaggerGrid, SwooshUnderline } from "@/components/ui/Motion";
import { Card, SectionLabel } from "@/components/ui/Primitives";
import { pillarIcons } from "@/components/ui/Icons";
import { pillars } from "@/lib/content";

export function Pillars() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <Reveal>
        <SectionLabel>What you learn</SectionLabel>
        <h2 className="mb-3 max-w-3xl text-4xl leading-tight font-extrabold lg:text-[46px]">
          Four tracks. One working builder at the end.
        </h2>
        <SwooshUnderline className="mb-4" />
        <p className="mb-11 max-w-[620px] text-[17px] leading-7 text-ink-muted">
          Each track ends with something that runs — not a quiz score.
        </p>
      </Reveal>

      <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar) => {
          const Icon = pillarIcons[pillar.slug as keyof typeof pillarIcons];
          return (
            <Card key={pillar.slug} className="h-full p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-tint">
                <Icon className="h-7 w-7 stroke-ink" />
              </div>
              <h3 className="mb-2 text-xl leading-7 font-extrabold">
                {pillar.title}
              </h3>
              <p className="mb-3.5 text-[15px] leading-6 text-ink-body">
                {pillar.blurb}
              </p>
              <p className="text-[13px] font-bold text-brand-strong">
                You build: {pillar.youBuild}
              </p>
            </Card>
          );
        })}
      </StaggerGrid>
    </section>
  );
}
