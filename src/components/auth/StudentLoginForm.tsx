"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

export function StudentLoginForm({ nextPath = "/dashboard" }: { nextPath?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setNotFound(false);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotFound(Boolean(data?.notFound));
        throw new Error(data?.error ?? "Sign in failed.");
      }
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setSubmitting(false);
    }
  }

  async function handleDemoLogin() {
    setSubmitting(true);
    setError("");
    setNotFound(false);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demo: true }),
      });
      if (!res.ok) throw new Error("Could not open demo preview.");
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper-sunken px-6 py-12">
      <div className="w-full max-w-[460px]">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image
              src="/logo-full.png"
              alt={site.name}
              width={1600}
              height={533}
              priority
              className="h-9 w-auto"
            />
          </Link>
          <Pill tone="outline" className="bg-brand-tint">
            {site.cohort.label}
          </Pill>
        </div>

        <Card className="p-7 shadow-stamp-soft">
          <h1 className="mb-1.5 text-2xl font-extrabold text-ink">
            Student log in
          </h1>
          <p className="mb-6 text-[15px] leading-6 text-ink-muted">
            Sign in with the email you used on the Cohort 01 waitlist to open
            your dashboard and profile.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-[13px] font-bold text-ink"
              >
                Registered email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoFocus
                autoComplete="email"
                disabled={submitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className="w-full rounded-btn border-2 border-line-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-ink disabled:opacity-60"
              />
            </div>

            {error ? (
              <div role="alert" className="text-sm font-semibold text-alert">
                <p>{error}</p>
                {notFound ? (
                  <p className="mt-1.5">
                    <Link
                      href="/waitlist"
                      className="font-bold text-brand-strong underline"
                    >
                      Join the Cohort 01 waitlist →
                    </Link>
                  </p>
                ) : null}
              </div>
            ) : null}

            <Button type="submit" fullWidth disabled={submitting}>
              {submitting ? "Signing in…" : "Log in →"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs font-bold tracking-[0.08em] text-ink-muted uppercase">
            <span className="h-px grow bg-line" />
            <span>or</span>
            <span className="h-px grow bg-line" />
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            size="sm"
            disabled={submitting}
            onClick={handleDemoLogin}
          >
            Preview as sample learner
          </Button>
        </Card>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <Link href="/" className="font-bold text-brand-strong hover:text-ink">
            ← Back to site
          </Link>
          <Link href="/admin" className="font-semibold text-ink-muted hover:text-ink">
            Admin login →
          </Link>
        </div>
      </div>
    </div>
  );
}
