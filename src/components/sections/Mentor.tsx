import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function Mentor() {
  return (
    <section id="mentor" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
      <div className="flex flex-wrap items-center gap-10">
        <div className="min-w-[280px] flex-[1_1_320px]">
          {/*
            Replace this block with:
            <Image src="/mentor.jpg" alt="[MENTOR NAME]" width={600} height={600}
                   className="aspect-square w-full rounded-card border-2 border-ink object-cover" />
          */}
          <div className="flex aspect-square w-full items-center justify-center rounded-card border-2 border-ink bg-brand-tint text-sm font-semibold text-ink-muted">
            Mentor photo
          </div>
        </div>

        <div className="min-w-0 flex-[999_1_520px]">
          <Reveal>
            <SectionLabel>Who teaches you</SectionLabel>
            <h2 className="mb-4 text-4xl leading-tight font-extrabold">
              {site.mentor.name}
            </h2>
          </Reveal>
          <p className="mb-4 text-[17px] leading-8 text-ink-body">
            {site.mentor.bio}
          </p>
          <p className="mb-7 text-[15px] leading-6 text-ink-muted">
            Live sessions {site.mentor.sessionDays} · {site.mentor.sessionTime} ·
            every one recorded
          </p>
          <Button href="/courses/ai-builder-track" variant="secondary" size="sm">
            Meet the full team
          </Button>
        </div>
      </div>
    </section>
  );
}
