import Image from "next/image";
import Link from "next/link";
import { footerColumns } from "@/lib/content";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-6 pt-16 pb-9 text-ink-soft">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-14">
        <div className="min-w-[260px] flex-[1_1_300px]">
          <Image
            src="/logo-ondark.png"
            alt={site.name}
            width={1600}
            height={533}
            className="mb-5 h-10 w-auto"
          />
          <p className="mb-5 max-w-[300px] text-[15px] leading-6 text-ink-dim">
            Practical AI skills for the people about to walk into the job market.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-ink-dim hover:text-ink-inverse"
          >
            {site.email}
          </a>
        </div>

        {footerColumns.map((col) => (
          <div key={col.heading} className="flex-[1_1_180px]">
            <p className="mb-4 text-xs font-bold tracking-[0.1em] text-ink-inverse uppercase">
              {col.heading}
            </p>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-ink-dim hover:text-ink-inverse"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap justify-between gap-5 border-t border-line-dark pt-6 text-sm text-ink-dim">
        <span>
          © {new Date().getFullYear()} {site.name}. {site.tagline}
        </span>
        <span>Privacy · Terms · Refunds</span>
      </div>
    </footer>
  );
}
