/** Sample learner state. Replace with real data from your backend. */

export const upNext = [
  {
    key: "L3",
    title: "Embeddings, and what 'similar' really means",
    meta: "Week 3 · 18 min video + notebook",
    status: "Today",
    tone: "brand" as const,
  },
  {
    key: "L4",
    title: "Build: wire a vector store into your app",
    meta: "Week 3 · 40 min build session",
    status: "Queued",
    tone: "muted" as const,
  },
  {
    key: "P2",
    title: "Submit project 02 for mentor review",
    meta: "Due [DATE] · reviewed within 48 hrs",
    status: "Due soon",
    tone: "alert" as const,
  },
  {
    key: "L5",
    title: "Office hours: bring your retrieval bugs",
    meta: "Live · [DAY] [TIME] IST",
    status: "Live",
    tone: "success" as const,
  },
];

export const statusStyles = {
  shipped: "bg-[#e3f3ee] text-success",
  "in-review": "bg-[#ffe8d4] text-brand-strong",
  "in-progress": "bg-[#e3ecf7] text-info",
  locked: "bg-[#f0eae2] text-ink-muted",
} as const;

export const statusLabels = {
  shipped: "Shipped",
  "in-review": "In review",
  "in-progress": "In progress",
  locked: "Locked",
} as const;

export const lesson = {
  slug: "chunking-strategies",
  week: "Week 3 · Retrieval",
  position: "Lesson 2 of 5",
  title: "Chunking strategies that don't lose context",
  summary:
    "Why fixed-size chunks break on tables and code, what overlap actually buys you, and how to pick a size by testing instead of guessing.",
  elapsed: "12:04",
  duration: "26:18",
  progress: 46,
  courseProgress: 38,
  notes: [
    "Split on meaning, not on character count. Paragraph and heading boundaries first, size second.",
    "Overlap by 10–15%. Enough that a sentence split across two chunks still makes sense in one of them.",
    "Measure before you tune. Write ten real questions, score retrieval on them, then change one setting at a time.",
  ],
  trap:
    "A 1,000-token chunk feels safe, but it buries the one sentence that answers the question. Smaller chunks with overlap almost always beat bigger ones.",
  code: `splitter = RecursiveCharacterTextSplitter(
    chunk_size=400,
    chunk_overlap=60,
    separators=["\\n\\n", "\\n", ". ", " "],
)
chunks = splitter.split_documents(docs)
print(len(chunks), "chunks")`,
  qa: [
    {
      who: "[STUDENT]",
      when: "2 days ago",
      text: "My retriever returns the right document but the wrong paragraph. Is that a chunking problem or a reranking problem?",
    },
    {
      who: "[MENTOR]",
      when: "2 days ago",
      text: "Usually chunking. Try 300–400 tokens with overlap before you add a reranker — rerankers hide the real issue and cost you latency.",
    },
    {
      who: "[STUDENT]",
      when: "yesterday",
      text: "Dropped to 400 with 60 overlap and 8 of my 10 test questions now hit. Thanks.",
    },
  ],
  outline: [
    { title: "What retrieval actually does", meta: "Video · 14 min", state: "done" as const },
    { title: "Chunking strategies that don't lose context", meta: "Video · 26 min · playing", state: "current" as const },
    { title: "Embeddings, and what 'similar' means", meta: "Video + notebook · 18 min", state: "todo" as const },
    { title: "Build: wire a vector store into your app", meta: "Build session · 40 min", state: "todo" as const },
    { title: "Ship project 02", meta: "Submission · reviewed in 48 hrs", state: "todo" as const },
  ],
};
