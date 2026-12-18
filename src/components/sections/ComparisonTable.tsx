import { Reveal } from "@/components/ui/Motion";
import { comparison } from "@/lib/content";

export function ComparisonTable() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20">
      <Reveal>
        <h2 className="mb-7 text-[34px] leading-10 font-extrabold tracking-tight">
          Line by line
        </h2>
      </Reveal>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] overflow-clip rounded-card border-2 border-ink border-separate border-spacing-0 bg-paper-raised">
          <thead>
            <tr>
              <th
                scope="col"
                className="w-2/5 bg-ink px-5 py-4 text-left text-[13px] font-bold tracking-[0.06em] text-ink-inverse uppercase"
              >
                What you get
              </th>
              {comparison.columns.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`w-1/5 px-5 py-4 text-left text-[13px] font-bold tracking-[0.06em] text-ink-inverse uppercase ${
                    i === 1 ? "bg-brand-strong" : "bg-ink"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, r) => {
              const last = r === comparison.rows.length - 1;
              const border = last ? "" : "border-b border-line";
              return (
                <tr key={row.feature}>
                  <th
                    scope="row"
                    className={`px-5 py-4 text-left text-[15px] leading-[22px] font-semibold text-ink-body ${border}`}
                  >
                    {row.feature}
                  </th>
                  {row.values.map((value, c) => (
                    <td
                      key={`${row.feature}-${c}`}
                      className={`px-5 py-4 text-[15px] leading-[22px] ${border} ${
                        c === 1 ? "bg-brand-tint font-bold text-ink" : ""
                      } ${value === "—" ? "text-ink-muted" : ""}`}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
