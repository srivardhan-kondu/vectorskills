import Image from "next/image";
import { Reveal, SwooshUnderline } from "@/components/ui/Motion";
import { CheckRow, SectionLabel } from "@/components/ui/Primitives";
import { outcomes } from "@/lib/content";

export function Outcomes() {
  return (
    <section className="bg-paper-sunken px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14">
        <div className="min-w-[300px] flex-[1_1_380px]">
          <Image
            src="/summit.png"
            alt="A flag planted on a summit"
            width={377}
            height={292}
            className="h-auto w-full max-w-[420px]"
          />
        </div>

        <div className="min-w-0 flex-[999_1_520px]">
          <Reveal className="mb-7">
            <SectionLabel>What you walk out with</SectionLabel>
            <h2 className="text-4xl leading-tight font-extrabold lg:text-[44px]">
              Proof, not a PDF
            </h2>
            <SwooshUnderline />
          </Reveal>
          <ul className="flex flex-col gap-4.5">
            {outcomes.map((item) => (
              <CheckRow key={item.title} title={item.title} detail={item.detail} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
