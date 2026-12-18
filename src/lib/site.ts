/**
 * Everything you need to change before launch lives here.
 *
 * Values still wrapped in [BRACKETS] are deliberate placeholders — replace
 * them with real numbers. Do not invent placement rates or learner counts:
 * if you don't have the number, cut the line instead of guessing.
 */
export const site = {
  name: "VectorSkills",
  tagline: "Be the upgrade.",
  description:
    "Practical, hands-on AI learning for final-year students and fresh grads. Eight weeks, six deployed projects, one portfolio that gets replies.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vectorskills.in",
  email: "hello@vectorskills.in",

  cohort: {
    label: "Cohort 01",
    startDate: "[COHORT START DATE]",
    launchMonth: "[MONTH YEAR]",
    closesOn: "[DATE]",
    seatsTotal: "[NN]",
    seatsLeft: "[NN]",
    earlyAccessDays: "[N]",
    scholarshipSeats: "[NN]",
  },

  course: {
    weeks: 8,
    projects: 6,
    hoursPerWeek: 4,
    format: "Live + recorded",
  },

  pricing: {
    emiMonths: "[N]",
    selfPaced: { oneTime: "₹[PRICE]", emi: "₹[X]/mo" },
    liveCohort: { oneTime: "₹[PRICE]", emi: "₹[X]/mo" },
    collegeMinSeats: "[NN]",
  },

  mentor: {
    name: "[MENTOR NAME]",
    bio: "[One short paragraph: where they've built AI in production, how many years, and the thing they're known for. Keep it to three sentences — students skim this.]",
    sessionDays: "[DAY] & [DAY]",
    sessionTime: "[TIME] IST",
  },

  social: {
    linkedin: "#",
    instagram: "#",
    youtube: "#",
    github: "#",
  },
} as const;

export const nav = [
  { label: "Courses", href: "/courses/ai-builder-track" },
  { label: "Projects", href: "/#projects" },
  { label: "Pricing", href: "/pricing" },
  { label: "For colleges", href: "/pricing#colleges" },
] as const;
