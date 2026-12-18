"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Primitives";
import { site } from "@/lib/site";

type Mode = "login" | "signup";

const OAUTH_ERRORS: Record<string, string> = {
  google_not_configured:
    "Google sign-in isn't configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local or Vercel Environment Variables.",
  google_cancelled: "Google sign-in was cancelled.",
  google_invalid_state: "Google sign-in session expired. Please try again.",
  google_unverified: "Your Google account email must be verified.",
  google_failed: "Google sign-in failed. Please try again or use email.",
};

const STAGE_OPTIONS = [
  "Final year",
  "Pre-final year",
  "Graduated, looking",
  "Working, switching",
];

const TRACK_OPTIONS = [
  "GenAI fundamentals",
  "Building AI apps",
  "Automation & agents",
  "Not sure yet",
];

const fieldClass =
  "w-full rounded-btn border-2 border-line-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-ink disabled:opacity-60";
const labelClass = "mb-1.5 block text-[13px] font-bold text-ink";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.02 21.17 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.02 14.03a7.17 7.17 0 0 1 0-4.06V6.83H1.01a11.98 11.98 0 0 0 0 10.34l4.01-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.83c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.21 0 3.02 2.83 1.01 6.83l4.01 3.14C6 7.02 8.75 4.83 12 4.83Z"
      />
    </svg>
  );
}

export function StudentAuthCard({
  initialMode = "login",
  nextPath = "/dashboard",
  initialError = "",
  googleConfigured = false,
}: {
  initialMode?: Mode;
  nextPath?: string;
  initialError?: string;
  googleConfigured?: boolean;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [stage, setStage] = useState("Final year");
  const [track, setTrack] = useState("GenAI fundamentals");
  const [college, setCollege] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [suggestSignup, setSuggestSignup] = useState(false);
  const [error, setError] = useState(OAUTH_ERRORS[initialError] ?? "");

  function switchMode(next: Mode) {
    setMode(next);
    setError("");
    setSuggestSignup(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setSuggestSignup(false);

    const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
    const payload =
      mode === "signup"
        ? { name, email, password, stage, track, college }
        : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setSuggestSignup(Boolean(data?.suggestSignup));
        throw new Error(
          data?.error ??
            (mode === "signup" ? "Sign up failed." : "Sign in failed."),
        );
      }
      router.push(nextPath);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not continue.");
      setSubmitting(false);
    }
  }

  async function handleDemoLogin() {
    setSubmitting(true);
    setError("");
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

  const googleHref = `/api/auth/google?next=${encodeURIComponent(nextPath)}`;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper-sunken px-6 py-12">
      <div className="w-full max-w-[480px]">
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
          {/* Mode switch */}
          <div
            role="tablist"
            aria-label="Account mode"
            className="mb-6 grid grid-cols-2 rounded-full border-2 border-ink bg-paper-sunken p-1"
          >
            {(
              [
                { id: "login", label: "Log in" },
                { id: "signup", label: "Sign up" },
              ] as const
            ).map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(item.id)}
                  className={`rounded-full py-2 text-sm font-bold transition-colors ${
                    active
                      ? "bg-brand text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <h1 className="mb-1.5 text-2xl font-extrabold text-ink">
            {mode === "signup"
              ? "Create your student account"
              : "Welcome back"}
          </h1>
          <p className="mb-5 text-[15px] leading-6 text-ink-muted">
            {mode === "signup"
              ? "Sign up to save your Cohort 01 profile, track progress, and referrals."
              : "Log in to open your learning dashboard and Cohort 01 profile."}
          </p>

          {/* Continue with Google */}
          <a
            href={googleHref}
            className="flex w-full items-center justify-center gap-3 rounded-btn border-2 border-ink bg-paper-raised px-5 py-3 text-[15px] font-bold text-ink shadow-stamp transition-[transform,box-shadow,background-color] duration-[80ms] ease-out hover:-translate-y-0.5 hover:bg-brand-tint hover:shadow-stamp-lg active:translate-y-1 active:shadow-none no-underline"
          >
            <GoogleMark />
            <span>Continue with Google</span>
          </a>

          {!googleConfigured ? (
            <p className="mt-2 text-center text-xs text-ink-muted">
              Set <code className="rounded bg-paper-sunken px-1 font-mono">GOOGLE_CLIENT_ID</code> &amp;{" "}
              <code className="rounded bg-paper-sunken px-1 font-mono">GOOGLE_CLIENT_SECRET</code> to enable Google OAuth.
            </p>
          ) : null}

          <div className="my-5 flex items-center gap-3 text-xs font-bold tracking-[0.08em] text-ink-muted uppercase">
            <span className="h-px grow bg-line" />
            <span>or with email</span>
            <span className="h-px grow bg-line" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" ? (
              <div>
                <label htmlFor="auth-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  disabled={submitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya R."
                  className={fieldClass}
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="auth-email" className={labelClass}>
                Email
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                disabled={submitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="auth-password" className={labelClass}>
                Password {mode === "signup" ? "(min 8 characters)" : ""}
              </label>
              <input
                id="auth-password"
                name="password"
                type="password"
                required
                minLength={mode === "signup" ? 8 : undefined}
                autoComplete={
                  mode === "signup" ? "new-password" : "current-password"
                }
                disabled={submitting}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  mode === "signup" ? "Create a password" : "Enter your password"
                }
                className={fieldClass}
              />
            </div>

            {mode === "signup" ? (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="auth-stage" className={labelClass}>
                      Stage
                    </label>
                    <select
                      id="auth-stage"
                      value={stage}
                      disabled={submitting}
                      onChange={(e) => setStage(e.target.value)}
                      className={fieldClass}
                    >
                      {STAGE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="auth-track" className={labelClass}>
                      Track interest
                    </label>
                    <select
                      id="auth-track"
                      value={track}
                      disabled={submitting}
                      onChange={(e) => setTrack(e.target.value)}
                      className={fieldClass}
                    >
                      {TRACK_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-college" className={labelClass}>
                    College (optional)
                  </label>
                  <input
                    id="auth-college"
                    type="text"
                    disabled={submitting}
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Your college or organization"
                    className={fieldClass}
                  />
                </div>
              </>
            ) : null}

            {error ? (
              <div role="alert" className="text-sm font-semibold text-alert">
                <p>{error}</p>
                {suggestSignup && mode === "login" ? (
                  <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    className="mt-1.5 text-sm font-bold text-brand-strong underline"
                  >
                    Switch to Sign up →
                  </button>
                ) : null}
              </div>
            ) : null}

            <Button type="submit" fullWidth disabled={submitting}>
              {submitting
                ? mode === "signup"
                  ? "Creating account…"
                  : "Signing in…"
                : mode === "signup"
                  ? "Create account →"
                  : "Log in →"}
            </Button>
          </form>

          <div className="mt-5 border-t border-line pt-4">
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
          </div>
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
