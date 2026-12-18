"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

type State = "idle" | "submitting" | "done" | "error";

const field =
  "w-full rounded-btn border-2 border-line-strong bg-paper-raised px-4 py-3.5 text-base text-ink placeholder:text-ink-muted focus:border-ink";
const label = "mb-1.5 block text-[13px] font-bold text-ink";

export function WaitlistForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json())?.error ?? "Request failed");
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again?",
      );
    }
  }

  if (state === "done") {
    return (
      <div className="max-w-[520px]">
        <h1 className="mb-4.5 text-5xl leading-[1.08] font-extrabold">
          You&apos;re on the list.
        </h1>

        <div className="mb-6 rounded-card border-2 border-ink bg-paper-raised p-7 shadow-stamp-soft">
          <p className="mb-1.5 text-[13px] font-bold tracking-[0.08em] text-brand-strong uppercase">
            Your place
          </p>
          <p className="mb-4.5 text-[44px] font-extrabold tracking-tight text-ink">
            #[NN]
          </p>
          <p className="mb-4.5 text-base leading-6 text-ink-body">
            We&apos;ll email you the full syllabus today and a free recorded
            session from week 1 shortly. Doors open {site.cohort.startDate}.
          </p>
          <hr className="mb-4.5 border-line" />
          <p className="mb-2.5 text-[15px] leading-6 text-ink-body">
            <strong className="text-ink">Want to move up?</strong> Every friend
            who joins with your link moves you a few places.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <input
              readOnly
              aria-label="Your referral link"
              value="vectorskills.in/r/[CODE]"
              className={`${field} min-w-0 flex-[999_1_240px] bg-paper-sunken`}
            />
            <Button
              onClick={() => navigator.clipboard?.writeText("vectorskills.in/r/[CODE]")}
              size="sm"
            >
              Copy
            </Button>
          </div>
        </div>

        <Link href="/" className="text-base font-bold text-brand-strong">
          ← Back to the site
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-4.5 text-5xl leading-[1.05] font-extrabold lg:text-[58px]">
        AI courses,
        <br />
        <span className="marker">launching soon</span>
      </h1>
      <p className="mb-8 max-w-[520px] text-lg leading-8 text-ink-body">
        Get on the list and you&apos;ll be first through the door: founder
        pricing, a free recorded session from week 1, and the full syllabus
        before anyone else sees it.
      </p>

      <form onSubmit={onSubmit} className="max-w-[520px]">
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="w-name">
              Your name
            </label>
            <input
              className={field}
              id="w-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Ananya R."
            />
          </div>
          <div>
            <label className={label} htmlFor="w-mail">
              Email
            </label>
            <input
              className={field}
              id="w-mail"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@college.edu"
            />
          </div>
        </div>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="w-stage">
              Where are you right now?
            </label>
            <select className={field} id="w-stage" name="stage" defaultValue="Final year">
              <option>Final year</option>
              <option>Pre-final year</option>
              <option>Graduated, looking</option>
              <option>Working, switching</option>
            </select>
          </div>
          <div>
            <label className={label} htmlFor="w-track">
              Most interested in
            </label>
            <select className={field} id="w-track" name="track" defaultValue="GenAI fundamentals">
              <option>GenAI fundamentals</option>
              <option>Building AI apps</option>
              <option>Automation &amp; agents</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </div>

        <div className="mb-5">
          <label className={label} htmlFor="w-college">
            College (optional)
          </label>
          <input
            className={field}
            id="w-college"
            name="college"
            type="text"
            placeholder="So we can tell you if your campus gets a batch"
          />
        </div>

        <Button type="submit" fullWidth disabled={state === "submitting"}>
          {state === "submitting" ? "Adding you…" : "Join the waitlist →"}
        </Button>

        {state === "error" ? (
          <p role="alert" className="mt-3 text-sm font-semibold text-alert">
            {message}
          </p>
        ) : null}

        <p className="mt-3.5 text-[13px] leading-5 text-ink-muted">
          No card, no call. One email when doors open, and nothing else —
          unsubscribe in a click.
        </p>
      </form>
    </>
  );
}
