"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FlameIcon } from "@/components/ui/Icons";
import type { SessionStudent } from "@/lib/student-auth";

const appNav = [
  { label: "My learning", href: "/dashboard" },
  { label: "Lessons", href: "/learn/chunking-strategies" },
  { label: "Projects", href: "/dashboard#projects" },
  { label: "Cohort", href: "/dashboard#cohort" },
];

export function AppHeader({
  current = "My learning",
  student,
}: {
  current?: string;
  student: SessionStudent;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  async function handleLogout() {
    setMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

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
            Cohort 01
          </span>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label={`Open profile menu for ${student.name}`}
              className="flex h-9.5 w-9.5 items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-brand text-sm font-extrabold text-ink transition-transform duration-[80ms] ease-out hover:-translate-y-0.5 active:translate-y-0.5"
            >
              {student.avatarUrl && !avatarFailed ? (
                <img
                  src={student.avatarUrl}
                  alt={student.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                student.initials
              )}
            </button>

            {menuOpen ? (
              <div
                role="menu"
                aria-label="Profile options"
                className="absolute right-0 z-50 mt-2.5 w-64 rounded-card border-2 border-ink bg-paper-raised p-3 shadow-stamp"
              >
                <div className="border-b border-line px-2.5 pb-2.5">
                  <p className="truncate text-sm font-extrabold text-ink">
                    {student.name}
                  </p>
                  <p className="truncate text-xs text-ink-muted">
                    {student.email}
                  </p>
                  <span className="mt-2 inline-block rounded-full border border-ink bg-brand-tint px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-ink uppercase">
                    {student.isDemo
                      ? "Sample preview"
                      : `${student.status}${student.position ? ` · #${student.position}` : ""}`}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-col gap-0.5">
                  <Link
                    role="menuitem"
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-2.5 py-2 text-sm font-bold text-ink hover:bg-brand-tint"
                  >
                    My profile
                  </Link>
                  <Link
                    role="menuitem"
                    href="/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-2.5 py-2 text-sm font-semibold text-ink-body hover:bg-brand-tint"
                  >
                    My learning
                  </Link>
                  <button
                    role="menuitem"
                    type="button"
                    onClick={handleLogout}
                    className="rounded-xl px-2.5 py-2 text-left text-sm font-semibold text-alert hover:bg-paper-sunken"
                  >
                    Log out
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
