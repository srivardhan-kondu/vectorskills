# VectorSkills — website

Marketing site and student dashboard for VectorSkills AI courses.
Built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

Design tokens come straight from the VectorSkills design system: warm paper,
ink black, one orange.

---

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

Requires Node 18.18+ (tested on Node 22).

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage — hero, four tracks, project showcase, 8-week grid, outcomes, mentor, pricing teaser, FAQ, final CTA |
| `/courses/ai-builder-track` | Course detail — enrol card, fit/not-fit, curriculum + projects + tools tabs, certificate |
| `/pricing` | Three plans with a pay-once / EMI toggle, a feature comparison table, refund promises |
| `/waitlist` | The "launching soon" capture page, with a success state |
| `/dashboard` | Logged-in student view — continue card, up next, portfolio, progress ring |
| `/learn/[slug]` | Lesson player — video shell, notes / code / Q&A tabs, week outline |
| `/admin` | Password-gated admin dashboard — view, filter, update, and export Neon DB student registrations |
| `/api/waitlist` | `POST` endpoint behind the waitlist form (persists to Neon when `DATABASE_URL` is set) |

---

## The two files you edit first

**`src/lib/site.ts`** — every number, date and price. Anything still written
as `[PRICE]`, `[COHORT START DATE]`, `[NN]` or `[MENTOR NAME]` is a deliberate
placeholder. Replace them before you ship.

> A note we'd keep: don't invent placement rates or learner counts. If you
> don't have the number, cut the line rather than printing one you can't back.
> The whole tone of this site is built on that.

**`src/lib/content.ts`** — all the copy: tracks, projects, weekly curriculum,
FAQs, comparison table, footer links. A non-developer can edit this file
safely; nothing in it is wired to logic.

`src/lib/dashboard.ts` holds the sample learner state for `/dashboard` and
`/learn`. Swap it for real data from your backend.

---

## Design tokens

All of them live in the `@theme` block at the top of `src/app/globals.css`.
Tailwind generates the utilities from those variables, so `bg-brand`,
`text-ink-muted`, `rounded-card` and `shadow-stamp` all trace back to one
value. Change the variable, the whole site follows.

Two rules worth not breaking:

1. **`brand` (`#F87000`) is a fill, never text on paper.** It reads 2.8:1,
   below AA. Orange that must be *read* uses `brand-strong` (`#A84700`, 5.6:1).
2. **White on `brand` fails (2.9:1).** Primary buttons are orange with ink
   text (6.2:1) — which is also what makes them look like the logo instead of
   a default framework button.

The flat, blurless `shadow-stamp` under primary buttons is the marker-drawn
signature. Keep it.

---

## Fonts

`Plus Jakarta Sans` (everything) and `Caveat` (handwritten accents only, one
or two phrases a page) load through `next/font/google` in
`src/app/layout.tsx`. They are fetched at build time, so your build machine
needs network access to `fonts.googleapis.com`. To self-host instead,
download the woff2 files into `src/app/fonts/` and switch to
`next/font/local`.

---

## Images

`public/` holds the logo lockups and the two house illustrations.

- `logo-full.png` — default lockup. Minimum width 120px.
- `logo-ondark.png` — the **only** file allowed on dark backgrounds. Never
  fade the light one down.
- `mark.png` — square spaces: favicon, avatar, certificate.
- `student-hero.png`, `summit.png` — line art drawn for **light** grounds;
  their interior fills are white, so they hollow out on dark.

The mentor photo on the homepage is a placeholder block — see the comment in
`src/components/sections/Mentor.tsx` for the `<Image>` to drop in.

---

## Waitlist signups

`POST /api/waitlist` validates the payload and then either:

- forwards it to `WAITLIST_WEBHOOK_URL` (a Google Sheet webhook, Zapier, your
  CRM), or
- logs it to the server console when that variable is empty, so the form
  works in development with zero setup.

Replace the forward with a database write when you have one. Rate limiting is
**not** included — add it before launch (Vercel KV, Upstash, or your WAF).

---

## Deploying

Works on Vercel with no configuration: push the repo, import it, set
`DATABASE_URL` (Neon Postgres), `ADMIN_PASSWORD`, `WAITLIST_WEBHOOK_URL` (optional), and `NEXT_PUBLIC_SITE_URL`, then deploy. Any Node host that
runs `npm run build && npm run start` works too.

---

## Before launch

- [ ] Replace every `[BRACKETED]` placeholder in `src/lib/site.ts`
- [ ] Drop in the real mentor photo
- [ ] Point the waitlist webhook at a real store
- [ ] Add rate limiting to `/api/waitlist`
- [ ] Add a favicon and an OG image (`src/app/icon.png`, `src/app/opengraph-image.png`)
- [ ] Wire real auth before `/dashboard` and `/learn` show anyone's data —
      right now they render sample state to anybody who visits
- [ ] Add analytics and a cookie notice if you use anything beyond first-party
