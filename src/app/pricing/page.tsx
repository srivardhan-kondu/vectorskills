import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Card, Scribble, SectionLabel } from "@/components/ui/Primitives";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { promises } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One course, three ways to take it. No upsells inside, no premium-support tier, no surprise exam fee at the end.",
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-3xl px-6 pt-18 pb-10 text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h1 className="mb-4.5 text-5xl leading-[1.07] font-extrabold lg:text-[56px]">
            Priced for someone who isn&apos;t earning yet
          </h1>
          <p className="text-lg leading-7 text-ink-body">
            One course, three ways to take it. No upsells inside, no
            &ldquo;premium support&rdquo; tier, no surprise exam fee at the end.
          </p>
        </section>

        <PricingPlans />
        <ComparisonTable />

        <section className="bg-paper-sunken px-6 py-18">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {promises.map((p) => (
              <Card key={p.title} className="bg-paper p-6">
                <h2 className="mb-2.5 text-[19px] leading-6 font-extrabold">
                  {p.title}
                </h2>
                <p className="text-[15px] leading-6 text-ink-body">{p.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-brand px-6 py-18 text-center">
          <h2 className="mb-3 text-4xl leading-tight font-extrabold tracking-tight lg:text-[42px]">
            Still deciding? Sit in on a session.
          </h2>
          <p className="mb-7 text-[17px] text-ink/85">
            Join the waitlist and we&apos;ll send you one full recorded session
            from week 1 — no card, no call.
          </p>
          <Link
            href="/waitlist"
            className="inline-block rounded-btn border-2 border-ink bg-ink px-9 py-4 text-[17px] font-bold text-paper no-underline hover:bg-black"
          >
            Send me a session
          </Link>
          <p className="mt-4">
            <Scribble className="text-ink">judge it for yourself</Scribble>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
