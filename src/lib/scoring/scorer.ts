import type { PromptVariant, ScoredVariant, TaskType } from "@/lib/ai/types";
import type { PromptScores } from "@/lib/ai/types";

// Task-type-specific vocabulary for context scoring
const CONTEXT_KEYWORDS: Record<TaskType, string[]> = {
  coding: [
    "function", "class", "api", "database", "algorithm", "library",
    "framework", "typescript", "python", "javascript", "async", "return",
    "endpoint", "schema", "interface",
  ],
  writing: [
    "audience", "tone", "article", "essay", "blog", "narrative",
    "argument", "paragraph", "word count", "reader", "publication",
    "editorial", "draft", "headline",
  ],
  business: [
    "stakeholder", "roi", "kpi", "proposal", "strategy", "market",
    "revenue", "client", "deliverable", "executive", "roadmap",
    "budget", "milestone", "metric",
  ],
  study: [
    "concept", "explain", "understand", "example", "quiz", "summary",
    "topic", "subject", "learn", "student", "beginner", "analogy",
    "principle", "definition",
  ],
  "image-generation": [
    "style", "lighting", "composition", "medium", "color", "resolution",
    "aspect ratio", "realistic", "artistic", "photograph", "render",
    "palette", "bokeh", "depth",
  ],
  "data-analysis": [
    "dataset", "correlation", "regression", "visualization", "trend",
    "metric", "column", "statistic", "pandas", "chart", "outlier",
    "hypothesis", "distribution", "variance",
  ],
};

const FILLER_PHRASES = [
  "some", "a few", "maybe", "kind of", "sort of", "stuff",
  "things", "good", "nice", "better", "just", "basically",
];

const IMPERATIVE_VERBS = [
  "write", "create", "generate", "analyze", "list", "explain",
  "describe", "build", "design", "calculate", "summarize", "produce",
  "develop", "implement", "provide",
];

const OUTPUT_FORMAT_MARKERS = [
  "json", "table", "bullet", "numbered", "markdown", "csv",
  "code block", "list", "paragraph", "diagram", "chart", "format",
];

const ROLE_PATTERNS = [
  /you are (a|an)/i,
  /act as/i,
  /as an? expert/i,
  /pretend (you are|to be)/i,
  /your role is/i,
];

const QUANTIFIER_PATTERNS = [
  /\d+\s*(words?|steps?|points?|items?|options?|examples?|sentences?|pages?)/i,
  /in\s+\d+\s*(words?|sentences?)/i,
  /at least\s+\d+/i,
  /\d+[-–]\d+\s*(words?|sentences?)/i,
];

const AUDIENCE_KEYWORDS = [
  "beginner", "expert", "junior", "senior", "student", "manager",
  "audience", "reader", "stakeholder", "customer", "developer",
  "non-technical", "technical", "general",
];

const CONSTRAINT_KEYWORDS = [
  "only", "must not", "avoid", "limit", "exclude", "without",
  "do not", "never", "restrict", "no more than", "constraint",
];

function cap(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function hasFillers(text: string): boolean {
  const lower = text.toLowerCase();
  return FILLER_PHRASES.some((p) => {
    const re = new RegExp(`\\b${p}\\b`);
    return re.test(lower);
  });
}

function hasImperativeOpener(text: string): boolean {
  const firstWord = text.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  return IMPERATIVE_VERBS.includes(firstWord);
}

function hasBulletOrNumberedStructure(text: string): boolean {
  return /(\n\s*[-*•]|\n\s*\d+[.)]\s)/m.test(text);
}

function hasDeliverableEnding(text: string): boolean {
  const last = text.slice(-120).toLowerCase();
  return (
    last.includes("provide") ||
    last.includes("return") ||
    last.includes("output") ||
    last.includes("deliver") ||
    last.includes("give me") ||
    last.includes("include")
  );
}

function scoreClarity(prompt: string): number {
  let score = 50;
  const sentences = prompt.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length >= 2) score += 10;
  if (!hasFillers(prompt)) score += 10;
  if (hasImperativeOpener(prompt)) score += 10;
  if (hasBulletOrNumberedStructure(prompt)) score += 10;
  if (hasDeliverableEnding(prompt)) score += 10;
  return cap(score);
}

function scoreContext(prompt: string, taskType: TaskType): number {
  let score = 30;
  const wordCount = countWords(prompt);
  const lower = prompt.toLowerCase();

  if (wordCount >= 30) score += 15;
  if (wordCount >= 60) score += 15;

  const domainKeywords = CONTEXT_KEYWORDS[taskType] ?? [];
  const domainMatches = domainKeywords.filter((kw) => lower.includes(kw)).length;
  if (domainMatches >= 1) score += 10;

  if (AUDIENCE_KEYWORDS.some((kw) => lower.includes(kw))) score += 10;

  if (CONSTRAINT_KEYWORDS.some((kw) => lower.includes(kw))) score += 10;

  if (lower.includes("example") || lower.includes("e.g.") || lower.includes("such as"))
    score += 10;

  return cap(score);
}

function scoreSpecificity(prompt: string, taskType: TaskType): number {
  let score = 40;
  const lower = prompt.toLowerCase();
  const domainKeywords = CONTEXT_KEYWORDS[taskType] ?? [];

  if (QUANTIFIER_PATTERNS.some((re) => re.test(prompt))) score += 15;

  const techTermCount = domainKeywords.filter((kw) => lower.includes(kw)).length;
  if (techTermCount >= 2) score += 15;

  if (CONSTRAINT_KEYWORDS.some((kw) => lower.includes(kw))) score += 15;

  // Named entities: capital words beyond sentence starts
  const namedEntityLike = (prompt.match(/\b[A-Z][a-z]{2,}\b/g) ?? []).filter(
    (w, i, arr) => arr.indexOf(w) === i && !["The", "A", "An", "In", "On", "For", "With"].includes(w)
  );
  if (namedEntityLike.length >= 2) score += 15;

  return cap(score);
}

function scoreOutputControl(prompt: string): number {
  let score = 20;
  const lower = prompt.toLowerCase();

  if (OUTPUT_FORMAT_MARKERS.some((m) => lower.includes(m))) score += 20;

  if (QUANTIFIER_PATTERNS.some((re) => re.test(prompt))) score += 20;

  const toneKeywords = ["formal", "casual", "professional", "concise", "detailed", "tone", "style"];
  if (toneKeywords.some((kw) => lower.includes(kw))) score += 20;

  if (
    lower.includes("section") ||
    lower.includes("heading") ||
    lower.includes("structure") ||
    lower.includes("step")
  )
    score += 20;

  if (ROLE_PATTERNS.some((re) => re.test(prompt))) score += 20;

  return cap(score);
}

export function scorePrompt(prompt: string, taskType: TaskType): PromptScores {
  const clarity = scoreClarity(prompt);
  const context = scoreContext(prompt, taskType);
  const specificity = scoreSpecificity(prompt, taskType);
  const outputControl = scoreOutputControl(prompt);
  const overall = cap(
    Math.round((clarity + context + specificity + outputControl) / 4)
  );
  return { clarity, context, specificity, outputControl, overall };
}

export function scoreAllVariants(
  variants: PromptVariant[],
  taskType: TaskType
): ScoredVariant[] {
  return variants.map((v) => ({
    ...v,
    scores: scorePrompt(v.prompt, taskType),
    rank: 1 as 1 | 2 | 3,
  }));
}

export function assignRanks(variants: ScoredVariant[]): ScoredVariant[] {
  const sorted = [...variants].sort(
    (a, b) => b.scores.overall - a.scores.overall
  );
  return variants.map((v) => {
    const rank = (sorted.findIndex((s) => s.id === v.id) + 1) as 1 | 2 | 3;
    return { ...v, rank };
  });
}
