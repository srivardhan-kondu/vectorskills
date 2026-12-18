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
  email: "Verticalskills01@gmail.com",
  phone: "9652886208",

  cohort: {
    label: "Cohort 01",
    startDate: "23 Jan 2027",
    launchMonth: "Jan 2027",
    closesOn: "20 Jan 2027",
    seatsTarget: 25,
    seatsTotal: "60",
    seatsLeft: "60",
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
    emiMonths: "3",
    liveCohort: {
      oneTime: "₹14,999",
      regular: "₹19,999",
      emi: "₹5,000/mo",
    },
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
    instagram: "https://instagram.com/VerticalSkills01",
    instagramHandle: "@VerticalSkills01",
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
