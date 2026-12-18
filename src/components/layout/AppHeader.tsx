import Image from "next/image";
import Link from "next/link";
import { FlameIcon } from "@/components/ui/Icons";

const appNav = [
  { label: "My learning", href: "/dashboard" },
  { label: "Lessons", href: "/learn/chunking-strategies" },
  { label: "Projects", href: "/dashboard#projects" },
  { label: "Cohort", href: "/dashboard#cohort" },
];

export function AppHeader({ current = "My learning" }: { current?: string }) {
  return (
    <header className="border-b border-line bg-paper px-6 py-3">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-8">
        <Link href="/" aria-label="VectorSkills home">
          <Image src="/mark.png" alt="VectorSkills" width={480} height={533} className="h-9 w-auto" />
        </Link>

        <nav className="flex grow flex-wrap items-center gap-6">
          {appNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={item.label === current ? "page" : undefined}
              className={`pb-1 text-[15px] font-semibold ${
                item.label === current
                  ? "border-b-[3px] border-brand text-ink"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-brand-tint px-3.5 py-1.5 text-[13px] font-bold text-ink">
            <FlameIcon className="h-4 w-4 stroke-brand stroke-[2.4]" />
            [N]-day streak
          </span>
          <span className="flex h-9.5 w-9.5 items-center justify-center rounded-full border-2 border-ink bg-brand text-sm font-extrabold text-ink">
            AR
          </span>
        </div>
      </div>
    </header>
  );
}
