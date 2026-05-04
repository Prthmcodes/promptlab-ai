import { nanoid } from "nanoid";
import type { AIProvider } from "./base-provider";
import type {
  AIProviderInput,
  AIProviderResponse,
  BestPromptExplanation,
  PromptVariant,
  TaskType,
  WeaknessItem,
} from "./types";
import { MOCK_DELAY_MS } from "@/lib/utils/constants";

interface MockTemplate {
  weaknesses: Omit<WeaknessItem, "id">[];
  variants: Record<
    "balanced" | "detailed-expert" | "short-efficient",
    { prompt: string; reasoning: string }
  >;
  bestExplanation: BestPromptExplanation;
}

const TEMPLATES: Record<TaskType, MockTemplate> = {
  coding: {
    weaknesses: [
      {
        category: "vague",
        severity: "high",
        description: "No programming language or runtime environment specified.",
        affectedText: undefined,
      },
      {
        category: "missing-context",
        severity: "high",
        description:
          "No problem domain, input data structure, or expected output described.",
      },
      {
        category: "no-output-format",
        severity: "medium",
        description:
          "Doesn't specify whether to include tests, comments, or type annotations.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "Write a Python function that {{original}}.\n\nRequirements:\n- Handle edge cases and invalid inputs\n- Include type hints\n- Add a brief docstring\n- Return the result (don't print it)\n\nProvide the complete function with a short usage example.",
        reasoning:
          "Specifies language and output contract without over-constraining. Good for most coding requests — clear enough to get quality output, concise enough not to restrict the model.",
      },
      "detailed-expert": {
        prompt:
          "You are a senior Python engineer writing production-ready code.\n\nTask: {{original}}\n\nDeliverables (in this exact order):\n1. The complete function with full type hints and PEP 484 annotations\n2. Input validation with descriptive error messages\n3. Edge case handling (empty input, None, type mismatches)\n4. Inline comments explaining non-obvious logic\n5. A pytest test suite with at least 3 test cases\n\nStyle guide: follow PEP 8, prefer clarity over cleverness, no global state.",
        reasoning:
          "Assigns a clear expert role, specifies exact deliverables in order, adds a style guide to prevent hallucinated frameworks, and requests tests to validate correctness. Ideal for code you plan to ship.",
      },
      "short-efficient": {
        prompt:
          "Python: {{original}}. Return production-ready code with type hints. No explanation needed.",
        reasoning:
          "Minimal token usage for simple tasks. Works best when the problem is well-understood and you just want clean code fast.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Coding tasks",
      reasons: [
        "Assigns an expert role, biasing the model toward production-quality output",
        "Lists deliverables in order, reducing hallucinated or incomplete responses",
        "Explicitly requests tests, which forces the model to think through edge cases",
        "Style guide prevents the model from inventing frameworks you didn't ask for",
      ],
      tradeoffs:
        "The Balanced version is a better fit when you need a quick prototype or the problem is simple. Short Efficient is ideal for boilerplate or utility functions where correctness is obvious.",
    },
  },

  writing: {
    weaknesses: [
      {
        category: "missing-context",
        severity: "high",
        description: "Target audience and publication context are not defined.",
      },
      {
        category: "vague",
        severity: "high",
        description: "The topic scope is too broad — no angle or thesis specified.",
      },
      {
        category: "no-output-format",
        severity: "medium",
        description:
          "No word count, tone, or structural format (headers, bullets, etc.) specified.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "Write a well-structured article about {{original}}.\n\nSpecifications:\n- Audience: general readers with intermediate knowledge\n- Length: 600–800 words\n- Include a compelling intro, 3 main points, and a conclusion\n- Tone: informative and engaging, not academic\n- Use clear subheadings for each section",
        reasoning:
          "Sets audience, length, and structure without dictating every sentence. Gives the model enough creative freedom while preventing aimless writing.",
      },
      "detailed-expert": {
        prompt:
          "You are a professional content writer specializing in {{original}}.\n\nWrite a 900-word article with the following structure:\n1. Hook (2–3 sentences that create curiosity)\n2. Context / why this matters now (100 words)\n3. Three main insights with supporting evidence (150 words each)\n4. Practical takeaway for the reader (100 words)\n5. Memorable closing line\n\nTone: authoritative but accessible. Avoid jargon unless defined. Do not use passive voice. No bullet points within sections — use flowing prose.",
        reasoning:
          "Provides a precise word count per section, explicit structure, and style rules that prevent lazy AI writing patterns (passive voice, excessive bullets). Best for content you're publishing.",
      },
      "short-efficient": {
        prompt:
          "Write a punchy 400-word piece on {{original}}. Hook opener, 3 key points, strong close. Conversational tone.",
        reasoning:
          "Best for social content, newsletters, or first drafts. Gets ideas down fast without extensive scaffolding.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Writing tasks",
      reasons: [
        "Per-section word counts prevent rambling and ensure balanced coverage",
        "Explicit style rules (no passive voice, no bullets) avoid generic AI writing patterns",
        "Role assignment biases the model toward professional-quality prose",
        "Structured outline gives reviewers clear checkpoints",
      ],
      tradeoffs:
        "Balanced is excellent for drafts or internal documents. Short Efficient suits social media, email subjects, or brainstorming sessions where speed matters more than polish.",
    },
  },

  business: {
    weaknesses: [
      {
        category: "missing-context",
        severity: "high",
        description: "No stakeholder, business context, or decision to be made described.",
      },
      {
        category: "vague",
        severity: "high",
        description: "The deliverable type (proposal, memo, analysis) is unspecified.",
      },
      {
        category: "hallucination-risk",
        severity: "medium",
        description:
          "Without real data, the model may invent statistics or market figures.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "Write a concise business brief about {{original}}.\n\nInclude:\n- Executive summary (2 sentences)\n- Current situation and key problem\n- 3 recommended actions with rationale\n- Expected outcomes\n- Next steps\n\nKeep to 1 page. Use professional but plain language.",
        reasoning:
          "Standard business document structure that most stakeholders expect. Concise format prevents information overload.",
      },
      "detailed-expert": {
        prompt:
          "You are a strategy consultant preparing a board-level brief on {{original}}.\n\nDocument structure:\n1. Executive Summary (3 sentences: problem, recommendation, impact)\n2. Situation Analysis (current state, root causes, stakeholder impact)\n3. Strategic Options (3 options with pros/cons for each)\n4. Recommendation with implementation roadmap (90-day milestones)\n5. Risk register (top 3 risks + mitigation)\n6. Success metrics (KPIs to track)\n\nConstraints: use real-world frameworks (SWOT, OKR, etc.) where applicable. Flag any assumptions with [ASSUMPTION] tags. Do not invent statistics — use placeholder brackets like [insert Q3 revenue data].",
        reasoning:
          "Board-level documents require clear decision framing, risk awareness, and explicit assumptions. The [ASSUMPTION] and placeholder pattern prevents hallucinated data — critical for business credibility.",
      },
      "short-efficient": {
        prompt:
          "Business brief on {{original}}: problem, 3 options, recommendation, next step. Bullet points. Half a page.",
        reasoning:
          "Ideal for internal Slack messages, quick decision memos, or kickoff meeting prep.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Business tasks",
      reasons: [
        "Board-level framing forces precision that generic prompts miss",
        "Explicit frameworks (SWOT, OKR) prevent vague recommendations",
        "[ASSUMPTION] tags make hallucination visible and fixable",
        "Risk register is standard in serious business documents",
      ],
      tradeoffs:
        "The Balanced version works well for internal memos and team updates. Short Efficient is ideal for Slack summaries or quick decision records.",
    },
  },

  study: {
    weaknesses: [
      {
        category: "vague",
        severity: "high",
        description: "Topic is too broad — no specific concept or learning goal identified.",
      },
      {
        category: "missing-context",
        severity: "high",
        description: "Knowledge level and prior understanding not established.",
      },
      {
        category: "no-output-format",
        severity: "low",
        description: "No preference for examples, analogies, or quiz format specified.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "Explain {{original}} to someone with basic familiarity with the subject.\n\nStructure:\n1. Core concept in 2–3 sentences\n2. How it works (step-by-step or key principles)\n3. A concrete real-world example\n4. Common misconceptions to avoid\n\nAvoid jargon unless immediately defined.",
        reasoning:
          "Covers the classic teaching arc: concept → mechanism → example → pitfalls. Works for most self-study situations.",
      },
      "detailed-expert": {
        prompt:
          "You are an expert educator teaching {{original}} to a curious learner with high-school-level background knowledge.\n\nLesson plan:\n1. The 'aha moment' definition — explain the core idea in one memorable analogy\n2. Foundational principles (3–5 bullet points with brief explanations)\n3. Worked example: walk through a real scenario step by step\n4. Edge cases and common errors beginners make\n5. Three practice questions (with answers hidden in a separate section)\n6. Further reading suggestions (concept names only, no URLs)\n\nTone: enthusiastic, Socratic. Use questions to prompt thinking before answering.",
        reasoning:
          "The Socratic structure and worked example force active engagement rather than passive reading. Practice questions with hidden answers enable self-testing — proven to boost retention.",
      },
      "short-efficient": {
        prompt:
          "Explain {{original}} simply. Core idea, one analogy, one example. 150 words max.",
        reasoning:
          "Best for quick reviews, Anki-style flashcard backs, or when you just need the gist before diving deeper.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Study / Learning tasks",
      reasons: [
        "The analogy-first approach maximizes concept stickiness",
        "Practice questions enable active recall, the most effective learning technique",
        "Socratic tone encourages thinking rather than passive absorption",
        "Edge cases section prevents common beginner mistakes",
      ],
      tradeoffs:
        "Balanced is great for quick concept checks or preparing notes. Short Efficient is perfect for flashcard creation or morning review.",
    },
  },

  "image-generation": {
    weaknesses: [
      {
        category: "vague",
        severity: "high",
        description:
          "No visual style, medium, or artistic reference specified — model will guess.",
      },
      {
        category: "missing-context",
        severity: "high",
        description: "Composition, lighting, and color palette are undefined.",
      },
      {
        category: "no-output-format",
        severity: "medium",
        description: "Aspect ratio and resolution not specified.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "{{original}}, digital art style, cinematic lighting, detailed background, vibrant colors, 4K, trending on ArtStation",
        reasoning:
          "Adds the most impactful image quality tokens (lighting, resolution, platform reference) without over-constraining the composition. Good for exploratory generation.",
      },
      "detailed-expert": {
        prompt:
          "{{original}}\n\nStyle: photorealistic digital painting, inspired by Greg Rutkowski and Simon Stålenhag\nLighting: golden hour, soft directional light from upper left, subtle rim light\nComposition: rule of thirds, subject in left third, detailed foreground, atmospheric depth haze\nColor palette: warm amber and deep teal, high contrast\nCamera: 85mm lens equivalent, shallow depth of field, bokeh background\nQuality: 8K UHD, intricate details, HDR, ray tracing\nNegative prompt: blurry, deformed hands, extra limbs, watermark, text, low quality",
        reasoning:
          "Specifies every visual dimension that image models respond to: style reference, lighting direction, composition rule, color palette, and camera simulation. The negative prompt prevents the most common AI image artifacts.",
      },
      "short-efficient": {
        prompt:
          "{{original}}, highly detailed, 4K, professional photography, studio lighting",
        reasoning:
          "Minimal but effective for models with strong defaults. Use when you want the model to make most creative decisions.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Image Generation tasks",
      reasons: [
        "Named artist references are the most powerful style control available",
        "Specific lighting direction prevents flat or muddy compositions",
        "Negative prompts eliminate the most common artifacts (deformed hands, extra limbs)",
        "Camera simulation tokens (85mm, shallow DoF) produce more natural-looking outputs",
      ],
      tradeoffs:
        "Balanced is ideal when you want variation and don't have a specific look in mind. Short Efficient works well with Midjourney's strong aesthetic defaults.",
    },
  },

  "data-analysis": {
    weaknesses: [
      {
        category: "missing-context",
        severity: "high",
        description:
          "No dataset structure, column names, or data types described.",
      },
      {
        category: "vague",
        severity: "high",
        description:
          "Analysis goal is unclear — descriptive stats, prediction, or anomaly detection?",
      },
      {
        category: "no-output-format",
        severity: "medium",
        description:
          "No preference for visualization type, output format, or code language specified.",
      },
    ],
    variants: {
      balanced: {
        prompt:
          "Analyze the dataset to {{original}}.\n\nDataset info: [describe columns and types here]\nGoal: identify key trends and patterns\n\nProvide:\n1. Summary statistics for numeric columns\n2. Top 3 insights from the data\n3. A Python script using pandas/matplotlib to visualize the main finding\n4. Recommended next steps for deeper analysis",
        reasoning:
          "Standard data analysis structure. Covers stats, insights, and code — everything a data analyst would expect in an initial EDA report.",
      },
      "detailed-expert": {
        prompt:
          "You are a senior data scientist. Perform a comprehensive analysis to {{original}}.\n\nDataset schema:\n- [Column name]: [type] — [description]\n- [Column name]: [type] — [description]\n(Add all relevant columns)\n\nAnalysis requirements:\n1. Data quality check (missing values, outliers, duplicates)\n2. Descriptive statistics with interpretation\n3. Correlation analysis — identify top 3 relationships\n4. Hypothesis: [state your hypothesis to test]\n5. Statistical test appropriate for the hypothesis with p-value interpretation\n6. Visualization: produce Python code (pandas + seaborn) for 3 publication-quality charts\n7. Conclusion with confidence level and caveats\n\nAssumptions: flag any assumptions about the data with [ASSUMPTION] tags.",
        reasoning:
          "Follows the scientific data analysis workflow: quality check → exploration → hypothesis → statistical test → conclusion. Requesting p-values and caveats prevents overconfident conclusions.",
      },
      "short-efficient": {
        prompt:
          "Dataset: [paste data or describe schema]. Goal: {{original}}. Give me Python code using pandas to answer this in under 20 lines.",
        reasoning:
          "Best for quick data questions where you need executable code fast, not a full analysis report.",
      },
    },
    bestExplanation: {
      winner: "detailed-expert",
      headline: "Detailed Expert wins for Data Analysis tasks",
      reasons: [
        "Data quality check first prevents garbage-in-garbage-out analysis",
        "Explicit hypothesis testing produces statistically defensible conclusions",
        "Schema specification prevents the model from assuming column names",
        "[ASSUMPTION] tags make implicit assumptions visible for review",
      ],
      tradeoffs:
        "Balanced is great for exploratory work or ad-hoc dashboards. Short Efficient is perfect when you know your data well and just need a quick query or transformation.",
    },
  },
};

export class MockProvider implements AIProvider {
  readonly name = "mock";

  async analyze(input: AIProviderInput): Promise<AIProviderResponse> {
    await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

    const template = TEMPLATES[input.taskType];
    const snippet = input.originalPrompt.slice(0, 60).trim();

    const weaknesses: WeaknessItem[] = template.weaknesses.map((w) => ({
      ...w,
      id: nanoid(),
    }));

    const variants: PromptVariant[] = (
      ["balanced", "detailed-expert", "short-efficient"] as const
    ).map((style) => ({
      id: nanoid(),
      style,
      label:
        style === "balanced"
          ? "Balanced"
          : style === "detailed-expert"
          ? "Detailed Expert"
          : "Short Efficient",
      prompt: template.variants[style].prompt.replace(
        /\{\{original\}\}/g,
        snippet
      ),
      reasoning: template.variants[style].reasoning,
    }));

    return {
      weaknesses,
      variants,
      bestExplanation: template.bestExplanation,
    };
  }
}
