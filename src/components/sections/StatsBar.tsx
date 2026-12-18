"use client";

import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";
import { stats } from "@/lib/content";

function parseStat(raw: string): { num: number | null; suffix: string } {
  if (raw.includes("[")) {
    return { num: null, suffix: raw };
  }
  const match = raw.match(/^(\d+)(.*)$/);
  if (!match) return { num: null, suffix: raw };
  return { num: Number(match[1]), suffix: match[2] };
}

function StatValue({ value, active }: { value: string; active: boolean }) {
  const { num, suffix } = parseStat(value);
  const current = useCountUp(num, active, 600);

  if (num === null) {
    return <>{value}</>;
  }
  return (
    <span className="tabular-nums">
      {current}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  const { ref, inView } = useInView<HTMLElement>(0.2);

  return (
    <section ref={ref} className="bg-ink px-6 py-9">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex-[1_1_200px]">
            <p className="mb-1 text-[34px] leading-tight font-extrabold tracking-tight text-brand">
              <StatValue value={stat.value} active={inView} />
            </p>
            <p className="text-[15px] text-ink-soft">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
