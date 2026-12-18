import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Motion";
import { Scribble } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="bg-brand px-6 py-20 text-center">
      <Reveal>
        <h2 className="mx-auto mb-4 max-w-[760px] text-4xl leading-tight font-extrabold tracking-tight lg:text-[50px]">
          {site.cohort.label} opens {site.cohort.startDate}.
          <br />
          Be in the first room.
        </h2>
        <p className="mb-8 text-lg leading-7 text-ink/85">
          Waitlist members get {site.cohort.earlyAccessDays} days of early access
          and founder pricing.
        </p>
      </Reveal>
      <Button
        href="/waitlist"
        variant="dark"
        className="px-9 py-4 text-[17px]"
      >
        Join the waitlist
      </Button>
      <p className="mt-4">
        <Scribble className="text-ink">takes 20 seconds, no card</Scribble>
      </p>
    </section>
  );
}
