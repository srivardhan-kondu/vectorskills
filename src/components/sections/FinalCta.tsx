import Link from "next/link";
import { Scribble } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="bg-brand px-6 py-20 text-center">
      <h2 className="mx-auto mb-4 max-w-[760px] text-4xl leading-tight font-extrabold tracking-tight lg:text-[50px]">
        {site.cohort.label} opens {site.cohort.startDate}.
        <br />
        Be in the first room.
      </h2>
      <p className="mb-8 text-lg leading-7 text-ink/85">
        Waitlist members get {site.cohort.earlyAccessDays} days of early access
        and founder pricing.
      </p>
      <Link
        href="/waitlist"
        className="inline-block rounded-btn border-2 border-ink bg-ink px-9 py-4 text-[17px] font-bold text-paper no-underline hover:bg-black"
      >
        Join the waitlist
      </Link>
      <p className="mt-4">
        <Scribble className="text-ink">takes 20 seconds, no card</Scribble>
      </p>
    </section>
  );
}
