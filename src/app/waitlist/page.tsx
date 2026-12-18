import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Pill, Scribble } from "@/components/ui/Primitives";
import { WaitlistForm } from "@/components/sections/WaitlistForm";
import { pillars, waitlistPerks } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Launching soon — early access",
  description:
    "Join the VectorSkills waitlist for founder pricing, a free recorded session and the full syllabus before anyone else.",
};

export default async function WaitlistPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const referredBy = typeof ref === "string" ? ref.trim().toUpperCase() : "";

  return (
    <main className="bg-paper">
      <header className="flex flex-wrap items-center justify-between gap-6 px-6 py-5">
        <Link href="/" aria-label={`${site.name} home`}>
          <Image
            src="/logo-full.png"
            alt={`${site.name} — ${site.tagline}`}
            width={1600}
            height={533}
            priority
            className="h-10 w-auto"
          />
        </Link>
        <Link href="/" className="text-[15px] font-semibold text-ink">
          ← Back to the site
        </Link>
      </header>

      <section className="mx-auto flex max-w-7xl flex-wrap items-start gap-14 px-6 pt-9 pb-20">
        <div className="min-w-0 flex-[999_1_520px]">
          <Pill tone="ink" className="mb-6">
            <span className="block h-2 w-2 rounded-full bg-brand" />
            {site.cohort.label} · launching {site.cohort.launchMonth}
          </Pill>
          <WaitlistForm referredBy={referredBy} />
        </div>

        <div className="min-w-[320px] flex-[1_1_400px]">
          <div className="relative overflow-hidden rounded-panel border-2 border-ink bg-brand-tint px-6 pt-6">
            <Scribble size="lg" className="absolute top-4 right-5 z-10 rotate-[5deg]">
              be the upgrade
            </Scribble>
            <Image
              src="/student-hero.png"
              alt="A student building with AI on a laptop"
              width={559}
              height={515}
              priority
              className="relative h-auto w-full"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {pillars.map((p) => (
              <div
                key={p.slug}
                className="rounded-2xl border-2 border-ink bg-paper-raised px-4 py-3.5"
              >
                <p className="text-sm leading-5 font-bold text-ink">{p.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-13">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {waitlistPerks.map((perk) => (
            <div key={perk.title}>
              <p className="mb-2 text-lg leading-6 font-extrabold text-ink-inverse">
                {perk.title}
              </p>
              <p className="text-[15px] leading-6 text-ink-dim">{perk.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
