import { AnnounceBar, SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { Pillars } from "@/components/sections/Pillars";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { WeekGrid } from "@/components/sections/WeekGrid";
import { Outcomes } from "@/components/sections/Outcomes";
import { Mentor } from "@/components/sections/Mentor";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  return (
    <>
      <AnnounceBar />
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <Pillars />
        <ProjectShowcase />
        <WeekGrid />
        <Outcomes />
        <Mentor />
        <PricingTeaser />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
