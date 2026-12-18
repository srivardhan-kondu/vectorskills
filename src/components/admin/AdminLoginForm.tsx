"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Pill } from "@/components/ui/Primitives";

export function AdminLoginForm({ adminConfigured }: { adminConfigured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Login failed.");
      }
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper-sunken px-6 py-12">
      <div className="w-full max-w-[440px]">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" aria-label="VectorSkills home">
            <Image
              src="/logo-full.png"
              alt="VectorSkills"
              width={1600}
              height={533}
              priority
              className="h-9 w-auto"
            />
          </Link>
          <Pill tone="ink">Admin</Pill>
        </div>

        <Card className="p-7 shadow-stamp-soft">
          <h1 className="mb-1.5 text-2xl font-extrabold text-ink">
            Admin sign in
          </h1>
          <p className="mb-6 text-[15px] leading-6 text-ink-muted">
            View waitlist signups, manage cohort statuses, and export student
            records from Neon.
          </p>

          {!adminConfigured ? (
            <div className="mb-5 rounded-2xl border-2 border-ink bg-brand-tint p-4 text-sm leading-6 text-ink">
              <p className="mb-1 font-bold">ADMIN_PASSWORD is not set</p>
              <p className="text-ink-body">
                Add <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs">ADMIN_PASSWORD</code>{" "}
                (and <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs">DATABASE_URL</code>)
                to <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs">.env.local</code>{" "}
                or Vercel Project Settings, then restart or redeploy.
              </p>
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[13px] font-bold text-ink"
              >
                Admin password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                autoFocus
                disabled={!adminConfigured || submitting}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter ADMIN_PASSWORD"
                className="w-full rounded-btn border-2 border-line-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-ink-muted focus:border-ink disabled:opacity-60"
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm font-semibold text-alert">
                {error}
              </p>
            ) : null}

            <Button
              type="submit"
              fullWidth
              disabled={!adminConfigured || submitting}
            >
              {submitting ? "Signing in…" : "Open admin dashboard →"}
            </Button>
          </form>
        </Card>

        <p className="mt-5 text-center text-sm">
          <Link href="/" className="font-bold text-brand-strong hover:text-ink">
            ← Back to VectorSkills
          </Link>
        </p>
      </div>
    </div>
  );
}
