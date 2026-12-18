"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { MenuIcon, CloseIcon } from "@/components/ui/Icons";
import { nav, site } from "@/lib/site";

export function AnnounceBar() {
  return (
    <div className="bg-ink px-6 py-2.5 text-center text-sm text-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
          {site.cohort.label}
        </span>
        <span>
          Doors open <strong>{site.cohort.startDate}</strong> · batch of{" "}
          {site.cohort.seatsTarget}–{site.cohort.seatsTotal} seats
        </span>
        <Link
          href="/waitlist"
          className="font-bold text-brand underline-offset-4 hover:underline"
        >
          Get early access →
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 80;
      setCondensed((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div
        className={`mx-auto flex max-w-7xl items-center gap-8 px-6 transition-[padding] duration-200 ease-out ${
          condensed ? "py-3" : "py-[18px]"
        }`}
      >
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image
            src="/logo-full.png"
            alt={`${site.name} — ${site.tagline}`}
            width={1600}
            height={533}
            priority
            className={`w-auto transition-[height] duration-200 ease-out ${
              condensed ? "h-[34px]" : "h-[42px]"
            }`}
          />
        </Link>

        <nav className="hidden grow items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[15px] font-semibold text-ink hover:text-brand-strong"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/login"
            className="text-[15px] font-semibold text-ink hover:text-brand-strong"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="text-[15px] font-semibold text-ink hover:text-brand-strong"
          >
            Sign up
          </Link>
          <Button href="/waitlist" size="sm">
            Join the waitlist
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-btn border-2 border-ink md:hidden"
        >
          {open ? (
            <CloseIcon className="h-5 w-5 stroke-ink" />
          ) : (
            <MenuIcon className="h-5 w-5 stroke-ink" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-paper px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {[
              ...nav,
              { label: "Log in", href: "/login" },
              { label: "Sign up", href: "/signup" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg font-bold text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/waitlist" fullWidth className="mt-3" onClick={() => setOpen(false)}>
            Join the waitlist
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
