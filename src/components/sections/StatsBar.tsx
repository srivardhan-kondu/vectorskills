import { stats } from "@/lib/content";

export function StatsBar() {
  return (
    <section className="bg-ink px-6 py-9">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex-[1_1_200px]">
            <p className="mb-1 text-[34px] leading-tight font-extrabold tracking-tight text-brand">
              {stat.value}
            </p>
            <p className="text-[15px] text-ink-soft">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
