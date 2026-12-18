import { Reveal, StaggerGrid, SwooshUnderline } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/Primitives";
import { projects } from "@/lib/content";

export function ProjectShowcase() {
  return (
    <section id="projects" className="scroll-mt-20 bg-ink px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionLabel onInk>The portfolio</SectionLabel>
          <h2 className="mb-3 max-w-3xl text-4xl leading-tight font-extrabold text-ink-inverse lg:text-[46px]">
            Six things you can show a recruiter
          </h2>
          <SwooshUnderline onInk className="mb-4" />
          <p className="mb-11 max-w-[640px] text-[17px] leading-7 text-ink-soft">
            Every one of them deployed, documented and on your GitHub before the
            cohort ends.
          </p>
        </Reveal>

        <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.no}
              className="flex h-full flex-col gap-3 rounded-card border border-line-dark bg-[#181d22] p-6"
            >
              <p className="text-xs font-bold tracking-[0.1em] text-brand uppercase">
                {project.no}
              </p>
              <h3 className="text-[21px] leading-7 font-extrabold text-ink-inverse">
                {project.title}
              </h3>
              <p className="grow text-[15px] leading-6 text-ink-soft">
                {project.blurb}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#3f4850] px-3 py-1 text-xs font-bold text-ink-inverse"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
