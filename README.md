# PromptLab AI

> Turn weak prompts into AI-ready masterpieces.

A portfolio-level full-stack web app that analyzes prompt weaknesses, generates 3 optimized variants, scores each across 4 dimensions, and recommends the best one with a full rationale.

🌐 **Live Demo:** [promptlab-ai-ruby.vercel.app](https://promptlab-ai-ruby.vercel.app)

---

## Screenshots

| Home | Optimizer |
|------|-----------|
| ![Home](screenshots/Home.jpeg) | ![Optimizer](screenshots/optimizer.png) |

| Weakness Analysis | Score Comparison |
|-------------------|-----------------|
| ![Weakness Analysis](screenshots/weakness-analysis.png) | ![Scores](screenshots/scores.jpeg) |

| History |
|---------|
| ![History](screenshots/history.png) |

---

## Features

- **Weakness Detection** — flags vague language, missing context, weak instructions, hallucination risks, and absent output format
- **3 Optimized Variants** — Balanced, Detailed Expert, and Short Efficient — tailored to your task type
- **Multi-Dimension Scoring** — Clarity, Context, Specificity, and Output Control (0–100 each) via heuristic analysis
- **Side-by-Side Comparison** — responsive 3-column grid with winner highlighted and fully explained
- **Session History** — saved to localStorage; filter by task type, search by prompt text, restore any session
- **6 Task Types** — Coding, Writing, Business, Study/Learning, Image Generation, Data Analysis
- **Dark / Light Mode** — system-aware, persists on refresh
- **Fully Responsive** — works on mobile (Tabs layout), tablet, and desktop

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui + Base UI |
| Animation | Framer Motion |
| Storage | localStorage (versioned JSON) |
| AI Layer | Mock (provider abstraction — Claude/OpenAI ready) |

---

## Architecture

### AI Pipeline

```
AIProviderInput
  └── Weakness Analyzer  →  WeaknessItem[]
  └── Variant Generator  →  PromptVariant[]  (Balanced / Expert / Short)
        └── Scorer        →  PromptScores (clarity, context, specificity, outputControl)
              └── Comparator  →  ScoredVariant[] with ranks
                    └── OptimizationResult  (saved to localStorage)
```

### Provider Abstraction

```typescript
// Every AI backend implements one interface:
export interface AIProvider {
  readonly name: string;
  analyze(input: AIProviderInput): Promise<AIProviderResponse>;
}

// Active provider — one line to swap:
export const activeProvider: AIProvider = new MockProvider();
```

### Scoring Algorithm

| Dimension | Base | Key signals |
|-----------|------|-------------|
| Clarity | 50 | Imperative opener, no filler words, ≥2 sentences, structured output |
| Context | 30 | Word count ≥30/60, domain keywords, audience mention, examples |
| Specificity | 40 | Quantifiers, tech terms, scope constraints, named entities |
| Output Control | 20 | Format specified, length constraint, tone/style, role assignment |

`overall = mean(clarity, context, specificity, outputControl)` — capped at 100.

Color thresholds: 🔴 < 50 · 🟡 50–74 · 🟢 ≥ 75

---

## Getting Started

```bash
git clone https://github.com/your-username/promptlab-ai
cd promptlab-ai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_AI_PROVIDER` | `mock` | `mock` \| `claude` \| `openai` |
| `ANTHROPIC_API_KEY` | — | Required when provider = `claude` |
| `OPENAI_API_KEY` | — | Required when provider = `openai` |

---

## Plugging in the Claude API

1. **Install** the Anthropic SDK: `npm install @anthropic-ai/sdk`

2. **Create** `src/lib/ai/claude-provider.ts`:

```typescript
import Anthropic from "@anthropic-ai/sdk";
import type { AIProvider } from "./base-provider";
import type { AIProviderInput, AIProviderResponse } from "./types";

export class ClaudeProvider implements AIProvider {
  readonly name = "claude";
  private client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  async analyze(input: AIProviderInput): Promise<AIProviderResponse> {
    const response = await this.client.messages.create({
      model: "claude-opus-4-7",
      max_tokens: 4096,
      messages: [{ role: "user", content: buildPrompt(input) }],
    });
    return parseResponse(response.content[0].text);
  }
}
```

3. **Update** `src/lib/ai/index.ts` — replace one line:
```typescript
import { ClaudeProvider } from "./claude-provider";
export const activeProvider: AIProvider = new ClaudeProvider();
```

4. **Add** to `.env.local`:
```
NEXT_PUBLIC_AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Project Structure

```
src/
├── app/                    Next.js App Router pages
│   ├── page.tsx            Home
│   ├── optimizer/          Optimizer tool
│   ├── history/            Session history
│   └── about/              Architecture docs
├── components/
│   ├── layout/             Navbar, Footer, ThemeToggle, PageTransition
│   ├── optimizer/          All optimizer UI components
│   ├── history/            History cards and list
│   ├── home/               Hero, features, how-it-works
│   └── about/              Pipeline diagram, tech stack, architecture
├── lib/
│   ├── ai/                 Provider abstraction + mock + pipeline
│   ├── scoring/            Heuristic scoring engine
│   ├── storage/            localStorage history
│   └── utils/              cn, constants, format helpers
└── hooks/
    ├── usePromptOptimizer  State machine for the optimization flow
    └── useHistory          localStorage-backed history CRUD
```

---

## localStorage Schema

Key: `promptlab_history`

```json
{
  "version": 1,
  "entries": [
    {
      "id": "abc123",
      "savedAt": 1714320000000,
      "result": {
        "id": "abc123",
        "originalPrompt": "...",
        "taskType": "coding",
        "timestamp": 1714320000000,
        "weaknesses": [...],
        "variants": [
          { "style": "balanced", "rank": 2, "scores": { "overall": 74 } },
          { "style": "detailed-expert", "rank": 1, "scores": { "overall": 92 } },
          { "style": "short-efficient", "rank": 3, "scores": { "overall": 66 } }
        ],
        "bestExplanation": { "winner": "detailed-expert" }
      }
    }
  ]
}
```

---

## Future Improvements

- Real Claude / OpenAI provider integration
- User accounts with cloud sync
- Prompt version diffing (original vs optimized)
- Batch optimization (submit multiple prompts)
- Export to PDF or Markdown
- Prompt library / favorites

---

## License

MIT © 2025 PromptLab AI
