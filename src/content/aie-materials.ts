// The sources of Proto AI Engineering, the same in every language: books, courses, guides,
// standards and Kazakhstan's laws. Every link goes to the publisher's or the author's own page and
// was opened before it was added (docs/research/2026-12-ai-engineering-course.md). `lessons` are
// the lessons that cite a source; a law's name is interface text (lms.engineering.materials.laws).
export type AieMaterialKind = "book" | "course" | "guide" | "standard" | "law";

export type AieMaterial = {
  kind: AieMaterialKind;
  // The original title; for a law, the key of its name in the interface text.
  title: string;
  by: string;
  year: number;
  url: string;
  lessons: readonly string[];
};

export const aieMaterials: readonly AieMaterial[] = [
  {
    kind: "book",
    title: "AI Engineering: Building Applications with Foundation Models",
    by: "Chip Huyen · O'Reilly",
    year: 2025,
    url: "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
    lessons: ["path", "models", "context", "metrics", "rag", "adapt", "observe"],
  },
  {
    kind: "course",
    title: "CS 224G: Apps With LLMs Inside",
    by: "Stanford University",
    year: 2026,
    url: "https://web.stanford.edu/class/cs224g/",
    lessons: ["path", "deploy", "launch"],
  },
  {
    kind: "course",
    title: "LLM Zoomcamp",
    by: "DataTalksClub",
    year: 2025,
    url: "https://github.com/DataTalksClub/llm-zoomcamp",
    lessons: ["rag", "metrics", "observe"],
  },
  {
    kind: "guide",
    title: "LLM Evals: Everything You Need to Know (FAQ)",
    by: "Hamel Husain, Shreya Shankar",
    year: 2025,
    url: "https://hamel.dev/blog/posts/evals-faq/",
    lessons: ["errors", "metrics", "evals"],
  },
  {
    kind: "guide",
    title: "Building effective agents",
    by: "Anthropic",
    year: 2024,
    url: "https://www.anthropic.com/engineering/building-effective-agents",
    lessons: ["agents"],
  },
  {
    kind: "guide",
    title: "Effective context engineering for AI agents",
    by: "Anthropic",
    year: 2025,
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    lessons: ["context", "agents"],
  },
  {
    kind: "guide",
    title: "Linux Foundation announces the formation of the Agentic AI Foundation",
    by: "Linux Foundation",
    year: 2025,
    url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation",
    lessons: ["agents"],
  },
  {
    kind: "standard",
    title: "OWASP Top 10 for LLM Applications 2026",
    by: "OWASP GenAI Security Project",
    year: 2026,
    url: "https://genai.owasp.org/top-10-for-llm-applications-2026/",
    lessons: ["security", "agents"],
  },
  {
    kind: "standard",
    title: "NIST AI 600-1: Generative Artificial Intelligence Profile",
    by: "NIST",
    year: 2024,
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
    lessons: ["security", "oversight"],
  },
  {
    kind: "standard",
    title: "Semantic conventions for generative AI systems",
    by: "OpenTelemetry",
    year: 2026,
    url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/",
    lessons: ["observe"],
  },
  {
    kind: "law",
    title: "ai",
    by: "adilet.zan.kz",
    year: 2025,
    url: "https://adilet.zan.kz/rus/docs/Z2500000230",
    lessons: ["privacy", "oversight"],
  },
  {
    kind: "law",
    title: "pd",
    by: "adilet.zan.kz",
    year: 2013,
    url: "https://adilet.zan.kz/rus/docs/Z1300000094",
    lessons: ["privacy", "deploy"],
  },
];
