import { site } from "./site";

/**
 * All marketing and course copy in one place, so a non-developer can edit
 * words without touching components.
 */

export type Pillar = {
  slug: string;
  title: string;
  blurb: string;
  youBuild: string;
};

export const pillars: Pillar[] = [
  {
    slug: "genai-fundamentals",
    title: "GenAI Fundamentals",
    blurb:
      "How models actually work — tokens, embeddings, context, and why prompts break.",
    youBuild: "a prompt-tested study assistant",
  },
  {
    slug: "build-ai-applications",
    title: "Build AI Applications",
    blurb:
      "RAG, vector search and a real front end. Ship it to a URL you can send.",
    youBuild: "a chat-over-your-notes app",
  },
  {
    slug: "automation-agents",
    title: "AI Automation & Agents",
    blurb: "Tools, function calling and workflows that run while you sleep.",
    youBuild: "an agent that handles your inbox",
  },
  {
    slug: "real-world-projects",
    title: "Real-World AI Projects",
    blurb:
      "A capstone picked from a real brief, reviewed line by line by a mentor.",
    youBuild: "your portfolio centrepiece",
  },
];

export const stats = [
  { value: `${site.course.weeks} weeks`, label: "Start to shipped capstone" },
  { value: `${site.course.projects} projects`, label: "Deployed, documented, yours" },
  { value: `${site.course.hoursPerWeek} hrs/week`, label: "Built around placement season" },
  { value: `${site.cohort.seatsTotal} seats`, label: `${site.cohort.label}, founder pricing` },
];

export type Project = {
  no: string;
  title: string;
  blurb: string;
  stack: string[];
  status?: "shipped" | "in-review" | "in-progress" | "locked";
};

export const projects: Project[] = [
  {
    no: "Project 01",
    title: "Study assistant that cites your notes",
    blurb:
      "Prompt engineering done properly — tested, versioned, and measured against real questions from your syllabus.",
    stack: ["Prompting", "Evals", "Python"],
    status: "shipped",
  },
  {
    no: "Project 02",
    title: "Chat over any PDF pile",
    blurb:
      "Chunking, embeddings and vector search, with a front end you deploy to a URL you can paste into a resume.",
    stack: ["RAG", "Vector DB", "Streamlit"],
    status: "in-review",
  },
  {
    no: "Project 03",
    title: "Resume → job description matcher",
    blurb:
      "Scores a resume against a JD and explains the gap. The project most students end up demoing in interviews.",
    stack: ["Embeddings", "FastAPI"],
    status: "in-progress",
  },
  {
    no: "Project 04",
    title: "Inbox agent with real tools",
    blurb:
      "Function calling, retries and guardrails — an agent that reads, drafts and files, and stops when it should.",
    stack: ["Agents", "Tool use"],
    status: "locked",
  },
  {
    no: "Project 05",
    title: "Lecture-to-notes automation",
    blurb:
      "Audio in, structured revision notes out, running on a schedule without you touching it.",
    stack: ["Whisper", "Automation"],
    status: "locked",
  },
  {
    no: "Capstone",
    title: "A real brief, reviewed line by line",
    blurb:
      "Pick from live briefs. Two mentor reviews, one public demo day, one case study written for a recruiter to read.",
    stack: ["Capstone", "Mentor review"],
    status: "locked",
  },
];

export type Week = {
  key: string;
  title: string;
  length: string;
  summary: string;
  lessons: string[];
};

export const weeks: Week[] = [
  {
    key: "Week 0",
    title: "Warm-up: Python, Git, terminal",
    length: "45 min",
    summary:
      "Done before day one so nobody is lost in session one. Install, run, commit — that's it.",
    lessons: ["Setup", "Python refresher", "Git basics", "Your first commit"],
  },
  {
    key: "Week 1",
    title: "How a model actually thinks",
    length: "4 hrs",
    summary:
      "Tokens, context windows, temperature and sampling. By the end you can explain why a prompt failed instead of re-rolling it.",
    lessons: ["Tokens & context", "Sampling", "Model families", "Cost per call"],
  },
  {
    key: "Week 2",
    title: "Prompting that holds up",
    length: "4 hrs",
    summary:
      "Structured output, few-shot design, and a small eval harness so you know a change made things better.",
    lessons: ["Structured output", "Few-shot", "Evals", "Prompt versioning"],
  },
  {
    key: "Week 3",
    title: "Retrieval: chat with your own documents",
    length: "5 hrs",
    summary:
      "Chunking strategies, embeddings, a vector store, and the retrieval bugs everyone hits once.",
    lessons: ["Chunking", "Embeddings", "Vector store", "Reranking"],
  },
  {
    key: "Week 4",
    title: "Ship it: from notebook to URL",
    length: "5 hrs",
    summary:
      "A front end, environment variables, deploy, and a link you can put on a resume.",
    lessons: ["Streamlit / Next", "Env & secrets", "Deploy", "Basic auth"],
  },
  {
    key: "Week 5",
    title: "Agents and tools",
    length: "5 hrs",
    summary:
      "Function calling, planning loops, retries and guardrails — and knowing when an agent is the wrong answer.",
    lessons: ["Function calling", "Planning loops", "Guardrails", "Cost control"],
  },
  {
    key: "Week 6",
    title: "Automation that runs without you",
    length: "4 hrs",
    summary:
      "Schedules, webhooks and queues. The unglamorous glue that turns a demo into something useful.",
    lessons: ["Webhooks", "Schedulers", "Queues", "Logging"],
  },
  {
    key: "Week 7–8",
    title: "Capstone, review and demo day",
    length: "10 hrs",
    summary:
      "Pick a live brief, build it, get two mentor reviews, write the case study, present it. Plus a placement-prep session on talking about your work.",
    lessons: ["Live brief", "Mentor review 1", "Mentor review 2", "Demo day", "Placement prep"],
  },
];

export const outcomes = [
  {
    title: "Six deployed projects with live URLs",
    detail: "Not notebooks. Things a recruiter can click.",
  },
  {
    title: "A GitHub that looks maintained",
    detail: "READMEs, commits across weeks, and a pinned capstone.",
  },
  {
    title: "A written case study of your capstone",
    detail: "The problem, your approach, what broke, what you'd do next.",
  },
  {
    title: "A verifiable certificate",
    detail:
      "One link, shareable on LinkedIn, tied to the projects you actually shipped.",
  },
];

export const faqs = [
  {
    q: "I'm from a non-CS branch. Will I keep up?",
    a: "Yes, and most of the first cohort is in the same boat. Week 0 is a Python and terminal warm-up you do before the course starts, and every build session is screen-shared step by step. What you do need is four honest hours a week.",
  },
  {
    q: "Does this get me a job?",
    a: "It gets you something to show. We do not promise placements and we will not print a number we can't back. What we do: a reviewed portfolio, a GitHub that looks maintained, and a placement-prep week covering how to talk about what you built.",
  },
  {
    q: "I already did a free AI course on YouTube.",
    a: "Then you know the gap — you can follow along but you can't start from a blank file. This course is built around that gap: briefs, not tutorials. You get stuck, you ask in the cohort channel, you ship.",
  },
  {
    q: "Final year, placement season, no time.",
    a: "Sessions are in the evening and everything is recorded. If you fall behind, you can roll into the next cohort once, free.",
  },
  {
    q: "What do I need on my laptop?",
    a: "Anything from the last five years with 8 GB RAM and a browser. All model work runs on APIs with credits included, so no GPU.",
  },
  {
    q: "Can my college run this for a batch?",
    a: "Yes — we run cohort licences for departments and placement cells. Write to us and we'll send the batch structure and pricing.",
  },
];

export const forYou = [
  "You're in your final year or 0–2 years out and your resume has coursework, not projects.",
  "You can follow a tutorial but freeze when the file is blank.",
  "You have four honest hours a week, evenings.",
  "You want to be the person who ships, not the one who lists tools.",
];

export const notForYou = [
  "You want a certificate without building six things.",
  "You're looking for a guaranteed-placement programme — we don't sell that.",
  "You already run AI systems in production; this will be slow for you.",
];

export const included = [
  "All live sessions, every one recorded",
  "6 guided projects with starter repos",
  "API credits for the whole course",
  "Two mentor reviews on your capstone",
  "Private cohort channel with mentors",
  "Placement-prep week and resume review",
  "One free roll-over to the next cohort",
];

export const tools = [
  "Python", "Git & GitHub", "VS Code", "Jupyter", "OpenAI API", "Claude API",
  "Hugging Face", "LangChain", "Chroma / pgvector", "FastAPI", "Streamlit",
  "Next.js", "Vercel", "n8n", "Whisper", "Postman",
];

export const promises = [
  {
    title: "Seven days to change your mind",
    detail:
      "Take the first week. If it isn't what you expected, write to us and we refund in full — no form, no exit interview.",
  },
  {
    title: "The price you see is the price",
    detail:
      "Credits, repos, reviews and the certificate are in. We will never put a part of the course behind a second payment.",
  },
  {
    title: "Need help paying?",
    detail: `We hold ${site.cohort.scholarshipSeats} need-based scholarship seats per cohort for students who can show it would otherwise be out of reach. One short form, no essay.`,
  },
];

export const waitlistPerks = [
  {
    title: "Founder pricing, locked",
    detail: `Waitlist members pay the ${site.cohort.label} price even if it goes up before you enrol.`,
  },
  {
    title: "A real session, free",
    detail:
      "One full recorded session from week 1 — so you judge the teaching, not the landing page.",
  },
  {
    title: "First pick of seats",
    detail: `${site.cohort.label} is deliberately small so every capstone gets reviewed properly.`,
  },
];

export const comparison = {
  columns: ["Self-paced", "Live cohort", "College batch"],
  rows: [
    { feature: "All 8 weeks of recordings", values: ["Yes", "Yes", "Yes"] },
    { feature: "6 project briefs + starter repos", values: ["Yes", "Yes", "Yes"] },
    { feature: "API credits for the course", values: ["Yes", "Yes", "Yes"] },
    { feature: "Live sessions, twice a week", values: ["—", "Yes", "Yes"] },
    { feature: "Private cohort channel with mentors", values: ["—", "Yes", "Yes"] },
    { feature: "Two mentor reviews on your capstone", values: ["—", "Yes", "Yes"] },
    { feature: "Demo day in front of the cohort", values: ["—", "Yes", "Yes"] },
    { feature: "Placement-prep week + resume review", values: ["—", "Yes", "Yes"] },
    { feature: "Verifiable certificate linked to your projects", values: ["Yes", "Yes", "Yes"] },
    { feature: "Free roll-over to the next cohort", values: ["—", "Once", "Once"] },
    { feature: "Faculty dashboard & batch reporting", values: ["—", "—", "Yes"] },
  ],
};

export const footerColumns = [
  {
    heading: "Courses",
    links: [
      { label: "AI Builder Track", href: "/courses/ai-builder-track" },
      { label: "GenAI Fundamentals", href: "/courses/ai-builder-track#curriculum" },
      { label: "Agents & Automation", href: "/courses/ai-builder-track#curriculum" },
      { label: "For colleges", href: "/pricing#colleges" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#mentor" },
      { label: "Mentors", href: "/#mentor" },
      { label: "Careers", href: "/waitlist" },
      { label: "Contact", href: "/waitlist" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "Project gallery", href: "/#projects" },
      { label: "Free prompt pack", href: "/waitlist" },
      { label: "Student dashboard", href: "/dashboard" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
];
