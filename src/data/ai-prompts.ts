import type { ToolDefinition, ToolFaq } from "./tools";

/** Who / what an AI prompt is best for. */
export type AiAudienceTag =
  | "students"
  | "teachers"
  | "office"
  | "seo"
  | "developers"
  | "marketing"
  | "writers"
  | "founders"
  | "hiring"
  | "data"
  | "creators"
  | "support"
  | "research"
  | "product"
  | "finance"
  | "sales"
  | "operations"
  | "design"
  | "legal";

export const AI_AUDIENCE_TAGS: Record<
  AiAudienceTag,
  { label: string; blurb: string }
> = {
  students: {
    label: "Students",
    blurb: "Study notes, quizzes, summaries, and assignment clarity.",
  },
  teachers: {
    label: "Teachers",
    blurb: "Lesson plans, rubrics, course outlines, and assessment design.",
  },
  office: {
    label: "Office",
    blurb: "Emails, minutes, SOPs, policies, and everyday admin writing.",
  },
  finance: {
    label: "Finance",
    blurb: "Budgets, invoices, cash flow, pricing, and variance checks.",
  },
  sales: {
    label: "Sales",
    blurb: "Outreach, discovery calls, proposals, and objection handling.",
  },
  operations: {
    label: "Operations",
    blurb: "Status updates, vendor comparisons, and runbooks.",
  },
  design: {
    label: "Design & UX",
    blurb: "Critique, research interviews, and UX writing.",
  },
  legal: {
    label: "Legal Ops",
    blurb: "Plain-language clause reading and checklist questions — not legal advice.",
  },
  seo: {
    label: "SEO Audit",
    blurb: "Meta tags, outlines, FAQs, and content checks for search pages.",
  },
  developers: {
    label: "Developers",
    blurb: "Code review, tests, SQL, regex, APIs, and bug reports.",
  },
  marketing: {
    label: "Marketing",
    blurb: "Landing pages, ads, social captions, and brand voice.",
  },
  writers: {
    label: "Writers",
    blurb: "Rewrites, blogs, newsletters, and plain-language edits.",
  },
  founders: {
    label: "Founders",
    blurb: "Pitch decks, OKRs, SWOT, and partnership outreach.",
  },
  hiring: {
    label: "Hiring & HR",
    blurb: "Job descriptions, interviews, reviews, and onboarding.",
  },
  data: {
    label: "Data & Spreadsheets",
    blurb: "CSV samples, formulas, charts, and anonymized teaching data.",
  },
  creators: {
    label: "Creators",
    blurb: "Image, video, podcast, and presentation briefs.",
  },
  support: {
    label: "Customer Support",
    blurb: "Helpful replies, FAQs, and escalation-safe answers.",
  },
  research: {
    label: "Research",
    blurb: "Research briefs, fact checks, and evidence-first summaries.",
  },
  product: {
    label: "Product",
    blurb: "User stories, retros, diagrams, and competitive notes.",
  },
};

/** Best-for tags per prompt slug (1–4 tags). */
const PROMPT_TAGS: Record<string, AiAudienceTag[]> = {
  "ai-image-generation-prompt": ["creators", "marketing"],
  "ai-presentation-prompt": ["office", "teachers", "founders"],
  "ai-content-check-prompt": ["writers", "seo", "office"],
  "ai-csv-generation-prompt": ["data", "developers", "teachers"],
  "ai-meeting-minutes-prompt": ["office", "product"],
  "ai-email-draft-prompt": ["office", "support", "hiring"],
  "ai-lesson-plan-prompt": ["teachers"],
  "ai-course-outline-prompt": ["teachers"],
  "ai-learning-outcomes-prompt": ["teachers"],
  "ai-rubric-feedback-prompt": ["teachers"],
  "ai-assessment-redesign-prompt": ["teachers"],
  "ai-sop-draft-prompt": ["office"],
  "ai-spreadsheet-formula-prompt": ["data", "office"],
  "ai-chart-analysis-prompt": ["data", "research", "founders"],
  "ai-data-anonymize-prompt": ["data", "teachers", "office"],
  "ai-rewrite-prompt": ["writers", "office", "students"],
  "ai-interview-brief-prompt": ["teachers", "product", "office"],
  "ai-blog-outline-prompt": ["writers", "seo", "marketing"],
  "ai-seo-meta-prompt": ["seo", "marketing", "writers"],
  "ai-product-description-prompt": ["marketing", "founders", "writers"],
  "ai-social-captions-prompt": ["marketing", "creators"],
  "ai-press-release-prompt": ["marketing", "founders", "office"],
  "ai-job-description-prompt": ["hiring", "office"],
  "ai-cover-letter-prompt": ["students", "hiring", "writers"],
  "ai-resume-bullets-prompt": ["students", "hiring", "writers"],
  "ai-code-review-prompt": ["developers"],
  "ai-unit-test-prompt": ["developers"],
  "ai-regex-helper-prompt": ["developers"],
  "ai-sql-query-prompt": ["developers", "data"],
  "ai-api-docs-prompt": ["developers", "product"],
  "ai-bug-report-prompt": ["developers", "product", "support"],
  "ai-user-story-prompt": ["product", "developers"],
  "ai-competitive-analysis-prompt": ["founders", "marketing", "research"],
  "ai-swot-prompt": ["founders", "product", "office"],
  "ai-customer-support-prompt": ["support", "office"],
  "ai-faq-generator-prompt": ["support", "seo", "marketing"],
  "ai-newsletter-prompt": ["marketing", "writers"],
  "ai-translation-tone-prompt": ["office", "writers", "teachers"],
  "ai-summarize-prompt": ["students", "office", "research"],
  "ai-action-items-prompt": ["office", "product"],
  "ai-research-brief-prompt": ["research", "students", "founders"],
  "ai-pitch-deck-prompt": ["founders", "marketing"],
  "ai-landing-page-copy-prompt": ["marketing", "founders", "seo"],
  "ai-ad-copy-prompt": ["marketing", "seo"],
  "ai-brand-voice-prompt": ["marketing", "writers", "founders"],
  "ai-interview-questions-prompt": ["hiring"],
  "ai-performance-review-prompt": ["hiring", "office"],
  "ai-policy-draft-prompt": ["office"],
  "ai-risk-assessment-prompt": ["office", "founders", "product"],
  "ai-mermaid-diagram-prompt": ["developers", "product", "office"],
  "ai-video-script-prompt": ["creators", "marketing"],
  "ai-podcast-notes-prompt": ["creators", "marketing", "writers"],
  "ai-quiz-generator-prompt": ["teachers", "students"],
  "ai-study-notes-prompt": ["students", "teachers"],
  "ai-midjourney-style-prompt": ["creators", "marketing"],
  "ai-fact-check-prompt": ["research", "writers", "seo"],
  "ai-accessibility-rewrite-prompt": ["writers", "product", "office"],
  "ai-contract-plain-english-prompt": ["legal", "office", "founders"],
  "ai-okr-prompt": ["founders", "product", "office"],
  "ai-sprint-retro-prompt": ["product", "developers"],
  "ai-onboarding-checklist-prompt": ["hiring", "office"],
  "ai-offer-email-prompt": ["hiring", "founders", "office"],
  "ai-budget-variance-prompt": ["finance", "office", "founders"],
  "ai-invoice-reminder-prompt": ["finance", "office", "sales"],
  "ai-expense-report-prompt": ["finance", "office"],
  "ai-cash-flow-summary-prompt": ["finance", "founders", "data"],
  "ai-pricing-analysis-prompt": ["finance", "sales", "founders"],
  "ai-financial-assumptions-prompt": ["finance", "founders", "data"],
  "ai-sales-outreach-prompt": ["sales", "marketing", "founders"],
  "ai-discovery-call-prompt": ["sales", "product"],
  "ai-sales-proposal-prompt": ["sales", "founders", "finance"],
  "ai-objection-handling-prompt": ["sales", "support"],
  "ai-project-status-prompt": ["operations", "office", "product"],
  "ai-vendor-comparison-prompt": ["operations", "finance", "office"],
  "ai-ops-runbook-prompt": ["operations", "developers", "office"],
  "ai-ux-critique-prompt": ["design", "product", "developers"],
  "ai-ux-interview-prompt": ["design", "research", "product"],
  "ai-ux-microcopy-prompt": ["design", "writers", "product"],
  "ai-nda-checklist-prompt": ["legal", "office", "founders"],
  "ai-meeting-agenda-prompt": ["office", "operations", "sales"],
  "ai-grant-application-prompt": ["writers", "founders", "finance"],
};

export type AiPromptMeta = {
  slug: string;
  shortName: string;
  tagline: string;
  description: string;
  keywords: string;
  related: string[];
  template: string;
  defaults: Record<string, string>;
  howTo: string[];
  faqs: ToolFaq[];
  benefits: string[];
  /** Editorial guide: [title, when useful, workflow, checks]. */
  guide: [string, string, string, string];
};

export function audienceLabel(tag: string) {
  return AI_AUDIENCE_TAGS[tag as AiAudienceTag]?.label || tag;
}

export function tagsForPrompt(slug: string): AiAudienceTag[] {
  return PROMPT_TAGS[slug] || [];
}

/** What to put in common placeholder fields (shown in the (i) tip). */
const PLACEHOLDER_HINTS: Record<string, string> = {
  ACTORS: "List the people or systems in the flow, separated by commas.",
  AMOUNT: "Exact amount due, with currency (copy from your invoice system).",
  ANGLE: "The persuasion angle or unique hook for this copy.",
  "API NAME": "Public name of the API you are documenting.",
  ASK: "What you want from the audience (funding, intro, feedback).",
  ASPECT: "Image aspect ratio such as 16:9, 1:1, or 3:2.",
  "ASPECT RATIO": "Final frame shape, e.g. 16:9 landscape or 1:1 square.",
  ASSESSMENTS: "When midterms, projects, or finals happen (week numbers).",
  ASSUMPTIONS: "Model or deal assumptions you are relying on — list them all.",
  AUDIENCE: "Who will read or use the result (role, level, context).",
  AUTH: "How callers authenticate, or “none” for public endpoints.",
  AVOID: "Topics, jargon, or techniques the answer must not use.",
  BASELINE: "Numbers or facts you already know before setting goals.",
  BEHAVIOR: "What the function or module is supposed to do.",
  BENEFIT: "The outcome the user gets after the story succeeds.",
  BENEFITS: "Perks you are allowed to mention; mark unknowns [TO CONFIRM].",
  BOILERPLATE: "Short approved company/about blurb for the release footer.",
  BRAND: "Brand or product name as it should appear in metadata.",
  BRIEF: "Paste the full assessment or assignment brief text.",
  BUDGET: "Budget facts you may state; mark unknown lines [TO CONFIRM].",
  BUDDY: "Name or role of the onboarding buddy / owner.",
  CELL: "Spreadsheet cell for the formula, e.g. D2.",
  CHANNEL: "Where this will be sent (email, LinkedIn, Google Ads, chat).",
  CHAPTERS: "How many chapter markers you want in the show notes.",
  CLAIMS: "List each claim on its own line for fact-checking.",
  CLAUSE: "Paste one contract clause only; remove unused personal data.",
  CLOS: "Course learning outcomes, numbered if you already have them.",
  CODE: "Paste a focused snippet or diff. Remove secrets first.",
  "COLOR ACCENTS": "Accent colors to lean toward (muted sage, warm paper, etc.).",
  COLUMNS: "Header names with types, one per line or comma-separated.",
  COMMITMENTS: "Known upcoming payments or obligations for the next period.",
  COMPANY: "Company you are applying to or writing about.",
  COMPETENCIES: "Skills the interview should probe.",
  COMPETITORS: "Rival products or categories to compare against.",
  COMPOSITION: "Camera angle and framing (overhead, centered, negative space).",
  CONSTRAINTS: "Hard rules the answer must obey (length, privacy, scope).",
  "CONTACT HOURS": "Weekly teaching hours for the course.",
  CONTEXT: "Background that helps the model stay relevant.",
  "COST FLOOR": "Minimum cost reality (COGS, support time, payment fees).",
  COUNT: "How many items, variants, or questions to produce.",
  "COURSE NAME": "Official or working title of the course.",
  CRITERIA: "Comparison or review dimensions that matter to you.",
  CTA: "The single next action you want the reader to take.",
  CURRENCY: "Currency code or symbol used in the numbers (USD, PKR, EUR).",
  DATELINE: "City and date line for a press release.",
  DEADLINE: "When a reply or deliverable is due, or [TO CONFIRM].",
  DECISION: "The choice this analysis should help you make.",
  DELIVERABLE: "What the assistant should eventually produce.",
  DETAIL: "How detailed the image should feel (textures, imperfections).",
  DIALECT: "SQL dialect such as PostgreSQL, MySQL, or BigQuery.",
  DRAFT: "Paste the draft text to review. Keep secrets out of public AIs.",
  "DUE DATE": "Invoice or deliverable due date as stated on the source document.",
  DURATION: "Lesson, call, or video length in minutes.",
  EDGES: "Edge cases the tests must cover.",
  ENDPOINTS: "List routes and short descriptions, one per line.",
  ENVIRONMENT: "Browser, OS, and environment where the bug happens.",
  ERRORS: "How errors are returned (HTTP codes, error body shape).",
  ESCALATION: "What the customer should do if steps fail.",
  EVIDENCE: "Real proof points only — no invented metrics.",
  EXAMPLE: "Concrete example the lesson or demo should use.",
  EXAMPLES: "Sample request/response JSON or payloads.",
  "EXTRA CRITERIA": "Additional review criteria beyond the defaults.",
  "EXTRA NEGATIVES": "Extra things the image must not include.",
  EXTRACT: "Anonymized student or document extract you may share.",
  FACTS: "Only facts you can stand behind; inventing is not allowed.",
  FEATURES: "Real product features only, comma-separated.",
  FLAVOR: "Regex flavor (JavaScript, Python, PCRE, etc.).",
  FOCUS: "Main headline focus for the press release.",
  FORBIDDEN: "Values that must never appear in generated data.",
  FORMAT: "Output shape (bullets, MCQ, YouTube script, Markdown).",
  FRAMEWORK: "Test framework such as Vitest, Jest, or pytest.",
  GOAL: "What success looks like for this prompt.",
  GOALS: "Next-period goals or original fuzzy goals to rewrite.",
  "HASHTAG RULE": "How many hashtags, if any, and any banned tags.",
  HOOK: "Opening hook for the video or newsletter.",
  HORIZON: "Forecast or model time horizon (e.g. 12 months).",
  INFLOWS: "Cash received in the period, categorized if possible.",
  INSPIRATION: "Generic styles or movements — avoid trademarked likenesses.",
  INTENT: "Search intent (informational, commercial, transactional).",
  "INVOICE NUMBER": "Exact invoice ID from your accounting system.",
  ISSUE: "Customer problem in their words, without private IDs.",
  JURISDICTION: "Legal region if known, otherwise leave [TO CONFIRM].",
  KEYWORD: "Primary search keyword or phrase for the page.",
  LENGTH: "Target length (words, characters, or minutes).",
  "LENGTH RULE": "Hard length constraint, e.g. 60 words or fewer.",
  LENS: "Camera lens / framing notes for image prompts.",
  LEVEL: "Audience level (beginner, mid, first-year, executive).",
  "LICENSE NOTE": "Confirm you are not requesting licensed characters.",
  LIGHTING: "Lighting style (soft window light, overcast, studio softbox).",
  LIKE: "Words and phrases that fit the brand voice.",
  LIMIT: "Character or word limit for this channel.",
  LIMITS: "Channel-specific length limits for headlines/descriptions.",
  LOCATION: "Work location or mode (remote, hybrid, city).",
  MATCHES: "Example strings the regex should match.",
  MEDIUM: "Art medium (photograph, watercolor, 3D render, etc.).",
  METRIC: "Calculation to run, e.g. enrolled ÷ applications.",
  METRICS: "Success measures you can actually track.",
  MIX: "Mix of interview question types to include.",
  MODEL: "Business model description you can defend.",
  MOOD: "Emotional tone of the image or team mood signals.",
  "MUST AVOID": "Claims, buzzwords, disqualifiers, or content that must not appear.",
  "MUST HAVES": "Required skills or content that cannot be optional.",
  "MUST INCLUDE": "Facts or sections that must appear in the output.",
  "MUST PRESERVE": "Details that must survive a rewrite unchanged.",
  NAME: "Policy, funder, or document name.",
  NEGATIVES: "Things the image generator must avoid.",
  "NEXT STEP": "Clear next action for the recipient.",
  "NICE TO HAVES": "Optional skills — keep them clearly optional.",
  "NON MATCHES": "Example strings the regex must not match.",
  NOTES: "Paste raw notes, transcript excerpts, or meeting bullets.",
  OBJECTIONS: "Objections from customers or stakeholders, one per line.",
  OBJECTIVE: "Qualitative OKR objective draft.",
  OFFER: "The concrete offer or value proposition.",
  "ONE LINER": "Single-sentence product description.",
  "OPENING CASH": "Cash balance at the start of the period.",
  OPTIONS: "Price or package options under consideration.",
  "OUT OF SCOPE": "Work explicitly not included in the proposal.",
  OUTCOME: "Observable skill or result learners should demonstrate.",
  OUTCOMES: "First-month outcomes for a new hire.",
  OUTFLOWS: "Cash spent in the period, categorized if possible.",
  "OVERALL CHECK": "Known overall total to reconcile against, if any.",
  OWNER: "Role or name responsible for the document or risk.",
  PALETTE: "Color palette guidance for the image.",
  "PAYMENT METHODS": "How the client is allowed to pay (from your invoice).",
  PEOPLE: "Hosts and guests for the episode.",
  PERIOD: "Reporting or review period, e.g. Q4 2026 or H2 2026.",
  PERSONA: "User persona for the story (role + context).",
  PLATFORM: "Social, ad, or UI surface (LinkedIn, workspace, Google Ads).",
  PLOS: "Program learning outcomes, if your institution uses them.",
  POINTS: "Key talking points to cover, kept short.",
  POLICY: "Policy limits you can enforce (expenses, support, privacy).",
  PRESERVE: "Entities that translation must keep (dates, names, numbers).",
  PRICING: "Approved price facts only; otherwise mark [TO CONFIRM].",
  PRINCIPLES: "Brand voice principles in plain language.",
  PRIORITY: "What should appear first in the rewrite.",
  PROBLEM: "Problem statement for a pitch, proposal, or product brief.",
  PROCESS: "Step-by-step process or UX flow, in plain language.",
  PRODUCT: "Product or feature name being described.",
  PROJECT: "Project, grant, or change being planned or risk-assessed.",
  PROOF: "Proof points you can defend (no invented testimonials).",
  PURPOSE: "Why this dataset, draft, model, or message exists.",
  QUESTION: "The research or SQL question to answer.",
  "QUESTION COUNT": "How many clarifying questions to ask first.",
  "QUESTION TOPICS": "Topics the clarifying questions should cover.",
  QUOTE: "Approved quote text, or leave [TO CONFIRM].",
  READER: "Who needs the plain-English explanation.",
  RECIPIENT: "Recipient role or relationship (not a private email).",
  "RECIPIENT ROLE": "Role of the people receiving the email.",
  RESPONSIBILITIES: "Day-to-day responsibilities for the role.",
  RISKS: "Risk areas or special concerns to watch.",
  ROLE: "Job title or role being written for.",
  ROLLBACK: "How to undo a bad change or restore the last good state.",
  "ROW COUNT": "How many data rows to generate (excluding header).",
  RUBRIC: "Scoring rubric with weights or criteria.",
  RULES: "Approved rules or facts the policy may use.",
  SALARY: "Salary band if approved; otherwise [TO CONFIRM].",
  SAMPLE: "Authorized sample row or dataset excerpt to transform.",
  SCENARIO: "The incident, UI state, or situation to handle.",
  SCHEMA: "Table headers and a few sample rows.",
  SCOPE: "What is in scope for this work.",
  SECTIONS: "Newsletter or page sections to include.",
  "SENDER ROLE": "Your role or the sender’s role.",
  SETTING: "Where the scene takes place.",
  SEVERITY: "Severity levels or your severity guess for the issue.",
  "SLIDE COUNT": "Target number of slides.",
  SLIDES: "Target number of pitch slides.",
  SOLUTION: "Your solution statement for the pitch or proposal.",
  SOURCE: "Paste the source text or procedure the answer must use.",
  "SOURCE LANG": "Language of the input text.",
  SPEAKER: "Name of the person who would give the quote.",
  STACK: "Language and framework of the code under review.",
  STAGE: "Reminder or process stage (first notice, second reminder, final).",
  STEPS: "Verified troubleshooting or process steps you can stand behind.",
  STYLE: "Visual style (photoreal, documentary, illustration).",
  SUBJECT: "Main subject of the image or lesson.",
  SYSTEM: "System or service the runbook covers.",
  SYSTEMS: "Systems and access a new hire needs.",
  TABLE: "Paste a CSV-like table for analysis.",
  TARGET: "Function, module, or language pair being targeted.",
  "TARGET LANG": "Language to translate into.",
  TEAM: "Team name for OKRs or onboarding.",
  TEXT: "Paste the text to rewrite or translate.",
  "TIME LIMIT": "Speaking or reading time in minutes.",
  TIMEBOX: "OKR period such as Q1 or 90 days.",
  TIMELINE: "Delivery timeline you can commit to.",
  "TIMING PATTERN": "Lesson timing blocks, e.g. 5+10+20+10+5.",
  TONE: "Voice for the output (plain, warm, formal, direct).",
  TOPIC: "Specific topic the prompt should cover.",
  TRACTION: "Real traction facts only — no invented users or revenue.",
  TYPE: "Diagram type, offer type, or content type.",
  "USE CASE": "Where the asset will be used (hero, thumbnail, ad).",
  VALUE: "Unique value the page or product actually delivers.",
  VENDORS: "Vendor or supplier names under comparison.",
  VOICE: "Brand or writer voice for captions or UI copy.",
  WEDGE: "Why you win a narrow beachhead market.",
  "WEEK COUNT": "Number of weeks in the course plan.",
  WHY: "Why this company or opportunity, using real facts.",
};

/** Tip text for a placeholder field; includes the example prefill when present. */
export function placeholderHint(key: string, example?: string) {
  const base =
    PLACEHOLDER_HINTS[key] ||
    `Enter a clear value for ${key.toLowerCase()}. Prefer real facts over guesses; use [TO CONFIRM] when something is unknown.`;
  const sample = example?.trim();
  if (!sample) return base;
  const short =
    sample.length > 140 ? `${sample.slice(0, 137).trimEnd()}…` : sample;
  return `${base} Example prefill: “${short}” — edit it to match your case.`;
}

/** Instructional markers that stay in the prompt and are not form fields. */
const PROMPT_MARKERS = new Set([
  "TO CONFIRM",
  "NEEDS SOURCE",
  "CHECK AUDIO",
  "UNCERTAIN",
  "INFERENCE",
  "EST",
  "PLACEHOLDER",
  "PLACEHOLDERS",
  "POLICY CHECK",
]);

/** Extract unique [PLACEHOLDER] keys in document order. */
export function extractPlaceholders(template: string): string[] {
  const keys: string[] = [];
  const seen = new Set<string>();
  for (const match of template.matchAll(/\[([A-Z0-9][A-Z0-9_ /-]{0,60})\]/g)) {
    const key = match[1];
    if (PROMPT_MARKERS.has(key) || seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}

/** Replace editable [KEY] tokens; markers and unknown keys stay as-is. */
export function fillPromptTemplate(
  template: string,
  values: Record<string, string>,
) {
  return template.replace(/\[([A-Z0-9][A-Z0-9_ /-]{0,60})\]/g, (full, key) => {
    if (PROMPT_MARKERS.has(key)) return full;
    if (!Object.prototype.hasOwnProperty.call(values, key)) return full;
    const v = values[key];
    // Empty values keep the bracket so missing inputs stay visible.
    return v.trim() === "" ? full : v;
  });
}

function faq(question: string, answer: string): ToolFaq {
  return { question, answer };
}

const sharedFaqs = (
  name: string,
): ToolFaq[] => [
  faq(
    `Does this ${name} run the AI model on this site?`,
    "No. You edit placeholders here, then open the filled prompt in ChatGPT, Claude, Grok, Perplexity, or another assistant you already use. The model runs on that provider.",
  ),
  faq(
    "Is my prompt uploaded to Ibrahim Tools?",
    "No. Placeholder values stay in your browser until you click an Open button or copy the prompt. Opening an assistant sends the filled prompt to that provider via their page (often a URL query).",
  ),
  faq(
    "What should I put in the [PLACEHOLDERS]?",
    "Replace every bracketed field with your real facts. Leave unknown items as [TO CONFIRM] rather than inventing details. Clear constraints produce clearer answers.",
  ),
];

const PROMPTS: AiPromptMeta[] = [
  {
    slug: "ai-image-generation-prompt",
    shortName: "AI Image Generation Prompt",
    tagline:
      "Build a detailed image-generation brief with subject, style, lighting, and safety constraints.",
    description:
      "Free AI image generation prompt builder. Fill placeholders for subject, style, lighting, composition, and negatives, then open the prompt in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai image prompt, image generation prompt, midjourney prompt, dalle prompt, chatgpt image prompt, free prompt builder",
    related: [
      "ai-presentation-prompt",
      "ai-video-script-prompt",
      "ai-brand-voice-prompt",
      "image-compressor",
    ],
    template: `Create ONE high-resolution [ASPECT RATIO] image for [USE CASE].

Subject: [SUBJECT]
Setting: [SETTING]
Style: [STYLE]
Lighting: [LIGHTING]
Camera / composition: [COMPOSITION]
Color accents: [COLOR ACCENTS]
Mood: [MOOD]

Constraints: [CONSTRAINTS]
Hard negatives: no logos, no readable personal data, no watermarks, [EXTRA NEGATIVES].

Output: describe the final image clearly so an image model can generate it in one pass. Do not invent brand names.`,
    defaults: {
      "ASPECT RATIO": "16:9 landscape",
      "USE CASE": "editorial website hero",
      SUBJECT: "a modern maker desk with laptop, notebook, and ceramic mug",
      SETTING: "daylit home studio",
      STYLE: "photorealistic documentary photography",
      LIGHTING: "soft natural window light",
      COMPOSITION: "slight overhead three-quarter view, subject centered with breathing room",
      "COLOR ACCENTS": "muted sage and warm paper tones",
      MOOD: "calm, focused, premium",
      CONSTRAINTS: "hyperrealistic materials, no plastic skin, no sci-fi glow",
      "EXTRA NEGATIVES": "no robots, no holograms, no stock-photo smile poses",
    },
    howTo: [
      "Edit each placeholder with your subject, style, and constraints.",
      "Review the live prompt preview.",
      "Copy or open the prompt in ChatGPT, Claude, Grok, Perplexity, or another assistant.",
      "Generate the image in your chosen tool, then compress or resize locally if needed.",
    ],
    faqs: sharedFaqs("image prompt"),
    benefits: [
      "Structured briefs reduce vague image results",
      "Works with ChatGPT, Claude, Grok, Perplexity, and more",
      "Placeholders stay editable until you open an assistant",
    ],
    guide: [
      "Write image prompts that models can actually follow",
      "Vague image requests produce generic results. A useful brief names the subject, setting, style, lighting, composition, and what must not appear. This tool keeps those fields as editable placeholders so you can reuse one structure across projects.",
      "Fill every bracketed field with concrete details. Prefer measurable constraints (aspect ratio, camera angle, lighting) over adjectives alone. Keep hard negatives short and specific. Then open the filled prompt in the assistant that will generate or refine the image.",
      "Check that brand names, faces, and private data are absent unless you intentionally need them. After generation, verify composition at the final crop size. Use the local image compressor or resizer on this site before publishing.",
    ],
  },
  {
    slug: "ai-presentation-prompt",
    shortName: "AI Presentation Prompt",
    tagline:
      "Brief an AI to draft a slide deck outline with titles, bullets, and speaker notes.",
    description:
      "Free AI presentation prompt generator. Describe audience, goal, and slide count, then open a structured deck brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai presentation prompt, slide deck prompt, powerpoint ai prompt, pitch deck outline, chatgpt slides prompt",
    related: [
      "ai-pitch-deck-prompt",
      "ai-landing-page-copy-prompt",
      "ai-video-script-prompt",
      "markdown-preview",
    ],
    template: `Act as a presentation designer and subject expert.

Audience: [AUDIENCE]
Goal: [GOAL]
Topic: [TOPIC]
Slide count: [SLIDE COUNT]
Tone: [TONE]
Must include: [MUST INCLUDE]
Must avoid: [MUST AVOID]

Return:
1) Slide-by-slide outline (title + 3-5 bullets each)
2) Speaker notes (2-4 sentences per slide)
3) One suggested visual idea per slide
4) A closing call-to-action slide

Do not invent statistics. Mark unknown facts as [TO CONFIRM]. Keep language skimmable for [TIME LIMIT] minutes of speaking.`,
    defaults: {
      AUDIENCE: "product managers and engineers",
      GOAL: "align the team on the Q2 launch plan",
      TOPIC: "shipping a privacy-first browser tools update",
      "SLIDE COUNT": "10",
      TONE: "clear, confident, non-hype",
      "MUST INCLUDE": "timeline, risks, owners, success metrics",
      "MUST AVOID": "buzzwords, unverifiable market claims",
      "TIME LIMIT": "12",
    },
    howTo: [
      "Set audience, goal, topic, and slide count.",
      "List must-include and must-avoid items.",
      "Preview the prompt and open it in your AI assistant.",
      "Paste the outline into your slide tool and replace [TO CONFIRM] facts.",
    ],
    faqs: sharedFaqs("presentation prompt"),
    benefits: [
      "Slide-ready structure with speaker notes",
      "Forces unknown facts to stay visible",
      "One-click open in major AI assistants",
    ],
    guide: [
      "Brief AI for decks people can present",
      "A presentation prompt fails when it asks for “make slides” without audience, goal, length, or evidence rules. This builder forces those constraints into the brief before you send it to an assistant.",
      "Fill placeholders with the real audience and speaking time. Keep must-include items short. Open the prompt in your preferred model, then move the outline into slides and replace every [TO CONFIRM] marker with verified facts.",
      "Read the speaker notes aloud once. Cut slides that do not support the goal. Do not paste confidential roadmap details into a public assistant unless your policy allows it.",
    ],
  },
  {
    slug: "ai-content-check-prompt",
    shortName: "AI Content Check Prompt",
    tagline:
      "Ask AI to review writing for clarity, claims, tone, and unsupported statements.",
    description:
      "Free AI content check prompt. Paste a draft, set review criteria, and open a structured quality review in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai content checker prompt, ai writing review, fact check prompt, content quality review, chatgpt edit prompt",
    related: [
      "ai-fact-check-prompt",
      "ai-rewrite-prompt",
      "ai-accessibility-rewrite-prompt",
      "word-counter",
    ],
    template: `Review the draft below as a careful editor.

Audience: [AUDIENCE]
Purpose: [PURPOSE]
Criteria: clarity, structure, tone, unsupported claims, repetition, and [EXTRA CRITERIA].

Return:
1) Overall verdict in one sentence
2) Strengths (max 3)
3) Issues with evidence from the draft (max 6)
4) Suggested rewrites for the weakest paragraphs
5) Claims that need sources, marked [NEEDS SOURCE]
6) What you did not check

Rules: do not invent facts; do not “improve” by adding unverifiable claims; preserve the author's intent.

DRAFT:
[DRAFT]`,
    defaults: {
      AUDIENCE: "busy professionals scanning on mobile",
      PURPOSE: "explain the product update without hype",
      "EXTRA CRITERIA": "jargon density and CTA clarity",
      DRAFT:
        "Paste your draft here. Keep sensitive personal data out of public assistants.",
    },
    howTo: [
      "Paste the draft into the DRAFT field.",
      "Set audience, purpose, and extra criteria.",
      "Open the filled prompt in your assistant.",
      "Apply only the suggestions you verify.",
    ],
    faqs: sharedFaqs("content check prompt"),
    benefits: [
      "Structured editorial review checklist",
      "Keeps unsupported claims visible",
      "Works with any major chat assistant",
    ],
    guide: [
      "Use AI as a reviewer, not an unchecked rewriter",
      "Content checks are most useful when the model must cite the draft, flag missing sources, and state what it did not verify. This prompt keeps those rules explicit.",
      "Paste a complete section rather than a whole book. Set the audience and purpose so tone feedback is grounded. Open the prompt in your assistant, then accept edits only after you confirm facts.",
      "Never paste secrets, credentials, or private student/employee records into a public model. For academic or legal writing, treat AI notes as advisory only.",
    ],
  },
  {
    slug: "ai-csv-generation-prompt",
    shortName: "AI CSV Generation Prompt",
    tagline:
      "Generate clean CSV samples with headers, types, and validation rules.",
    description:
      "Free AI CSV generation prompt. Specify columns, row count, and constraints, then open the prompt in ChatGPT, Claude, Grok, or Perplexity to produce CSV.",
    keywords:
      "ai csv generator prompt, generate csv chatgpt, synthetic data csv, csv prompt template, structured data prompt",
    related: [
      "csv-to-json",
      "json-to-csv",
      "ai-spreadsheet-formula-prompt",
      "ai-data-anonymize-prompt",
    ],
    template: `Create a CSV dataset.

Purpose: [PURPOSE]
Row count: [ROW COUNT]
Delimiter: comma
Headers and types:
[COLUMNS]

Rules:
- First row must be headers exactly as specified
- Use realistic but fictional values
- No personally identifiable real people
- Mark impossible values as blank rather than inventing [FORBIDDEN]
- Escape commas and quotes using standard CSV quoting
- Return ONLY the CSV (no markdown fences unless asked)

Extra constraints: [CONSTRAINTS]`,
    defaults: {
      PURPOSE: "demo product analytics for a workshop",
      "ROW COUNT": "25",
      COLUMNS:
        "date (YYYY-MM-DD), channel (organic|paid|referral), sessions (int), signups (int), country (ISO2)",
      FORBIDDEN: "real emails, phone numbers, or national IDs",
      CONSTRAINTS: "signups <= sessions; dates within the last 90 days",
    },
    howTo: [
      "Define purpose, row count, and column types.",
      "Add constraints that prevent impossible rows.",
      "Open the prompt in an AI assistant and copy the CSV.",
      "Validate locally with the CSV to JSON tool if needed.",
    ],
    faqs: sharedFaqs("CSV prompt"),
    benefits: [
      "Header-first CSV structure",
      "Synthetic data without real PII",
      "Pairs with local CSV ↔ JSON tools",
    ],
    guide: [
      "Ask AI for CSV you can actually import",
      "CSV generation fails when headers, types, and constraints are fuzzy. This prompt asks for an exact header row, fictional values, and explicit rules for blanks and quoting.",
      "List each column with a type. State row count and business rules such as signups ≤ sessions. Open the prompt in your assistant, then validate the result with a CSV parser before sharing.",
      "Do not request real customer exports through a public model. Prefer synthetic samples for demos. If you need anonymization of authorized data, use the data anonymize prompt with a minimal dataset.",
    ],
  },
  {
    slug: "ai-meeting-minutes-prompt",
    shortName: "AI Meeting Minutes Prompt",
    tagline:
      "Turn rough notes into minutes, actions, owners, and follow-up email drafts.",
    description:
      "Free AI meeting minutes prompt. Paste notes, keep undecided items visible, and open structured minutes in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai meeting minutes prompt, action items prompt, meeting notes to minutes, chatgpt meeting summary",
    related: [
      "ai-action-items-prompt",
      "ai-email-draft-prompt",
      "ai-csv-generation-prompt",
      "remove-duplicate-lines",
    ],
    template: `From these notes, prepare:
1) Word-ready minutes
2) Action tracker as CSV: Action, Owner, Due date, Status
3) Short follow-up email draft

Rules:
- Keep owners and dates consistent
- List undecided matters separately
- Do not invent approval or send anything
- Mark missing owners/dates as [TO CONFIRM]
- Tone: [TONE]

NOTES:
[NOTES]`,
    defaults: {
      TONE: "plain professional English",
      NOTES:
        "8 Dec meeting: Alex will update the checklist by 11 Dec. Sam will review fee wording by 12 Dec. Online payments were discussed; no decision.",
    },
    howTo: [
      "Paste raw notes into NOTES.",
      "Choose the tone for minutes and email.",
      "Open in your AI assistant.",
      "Confirm owners and dates before sending the follow-up.",
    ],
    faqs: sharedFaqs("meeting minutes prompt"),
    benefits: [
      "Minutes + CSV actions + email in one brief",
      "Blocks invented approvals",
      "Workshop-tested structure",
    ],
    guide: [
      "Convert meeting notes without inventing decisions",
      "Useful minutes separate decisions from discussion. This prompt asks for minutes, a CSV action tracker, and a follow-up email while forbidding invented approvals.",
      "Paste the notes as captured. Prefer names and dates already spoken in the meeting. Open the prompt in your assistant, then replace every [TO CONFIRM] before circulation.",
      "Do not paste confidential HR or legal transcripts into a public assistant unless policy allows. For sensitive meetings, redact names first.",
    ],
  },
  {
    slug: "ai-email-draft-prompt",
    shortName: "AI Email Draft Prompt",
    tagline:
      "Draft clear emails with purpose, audience, and a visible call to action.",
    description:
      "Free AI email draft prompt. Set recipient, goal, and constraints, then open a ready-to-edit email brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai email writer prompt, chatgpt email draft, professional email prompt, cold email prompt template",
    related: [
      "ai-meeting-minutes-prompt",
      "ai-customer-support-prompt",
      "ai-rewrite-prompt",
      "character-counter",
    ],
    template: `Draft an email.

To: [RECIPIENT ROLE]
From: [SENDER ROLE]
Goal: [GOAL]
Key facts (use only these): [FACTS]
Tone: [TONE]
Length: [LENGTH]
CTA: [CTA]

Return subject line options (3) and one email body.
Do not invent deadlines, prices, or commitments.
Mark gaps as [TO CONFIRM]. Do not send.`,
    defaults: {
      "RECIPIENT ROLE": "project stakeholders",
      "SENDER ROLE": "product lead",
      GOAL: "confirm the Friday demo time and prep checklist",
      FACTS: "Demo is Friday 15:00 local; agenda covers beta metrics and open bugs",
      TONE: "concise and courteous",
      LENGTH: "under 150 words",
      CTA: "reply with blockers by Thursday noon",
    },
    howTo: [
      "Fill recipient, goal, facts, and CTA.",
      "Preview the prompt.",
      "Open it in your assistant and pick a subject line.",
      "Replace [TO CONFIRM] items before sending from your mailbox.",
    ],
    faqs: sharedFaqs("email prompt"),
    benefits: [
      "Fact-bounded drafts",
      "Multiple subject options",
      "Clear CTA requirement",
    ],
    guide: [
      "Draft emails that stay inside the facts you supply",
      "Email prompts go wrong when the model invents deadlines or softens hard requirements. This template locks key facts and forbids unverified commitments.",
      "List only facts you can stand behind. Set length and CTA. Open the prompt in your assistant, then send from your own mailbox after a human review.",
      "Avoid pasting private addresses or confidential attachments into public models. Use roles instead of personal emails when possible.",
    ],
  },
  {
    slug: "ai-lesson-plan-prompt",
    shortName: "AI Lesson Plan Prompt",
    tagline:
      "Plan a timed lesson with outcomes, activities, and a misconception check.",
    description:
      "Free AI lesson plan prompt for educators. Set topic, duration, and level, then open a structured lesson brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai lesson plan prompt, teaching prompt, chatgpt lesson plan, education prompt template",
    related: [
      "ai-course-outline-prompt",
      "ai-learning-outcomes-prompt",
      "ai-quiz-generator-prompt",
      "ai-rubric-feedback-prompt",
    ],
    template: `Act as a [SUBJECT] lecturer. Plan a [DURATION]-minute lesson for [LEVEL] learners.

Topic: [TOPIC]
Example focus: [EXAMPLE]
Learning outcome: [OUTCOME]

Include:
- Timed agenda ([TIMING PATTERN] minutes)
- Worked example with expected output
- One practice task
- One common misconception check
- A written alternative to an oral explanation

Avoid: [AVOID]
Do not invent required readings or institutional rules.`,
    defaults: {
      SUBJECT: "computer science",
      DURATION: "50",
      LEVEL: "first-year beginners",
      TOPIC: "Python for-loops",
      EXAMPLE: "printing numbers 1 to 5",
      OUTCOME: "students can write a for-loop that prints 1 to 5 and explain each step",
      "TIMING PATTERN": "5+10+20+10+5",
      AVOID: "advanced syntax, list comprehensions, and unexplained jargon",
    },
    howTo: [
      "Set subject, duration, level, and outcome.",
      "Choose a concrete example focus.",
      "Open the prompt in your teaching assistant of choice.",
      "Adapt timings to your classroom before delivery.",
    ],
    faqs: sharedFaqs("lesson plan prompt"),
    benefits: [
      "Timed agenda with practice and checks",
      "Observable learning outcome",
      "Higher-education workshop pattern",
    ],
    guide: [
      "Plan lessons with outcomes you can observe",
      "Lesson prompts work when outcomes are observable and timings are explicit. This builder follows the workshop pattern: brief, example, practice, misconception check.",
      "Write a skill students can demonstrate, not a vague “understand X.” Open the prompt in your assistant, then adjust for room constraints and accessibility needs.",
      "Do not invent institutional policies. Keep assessment evidence realistic for the allotted minutes.",
    ],
  },
  {
    slug: "ai-course-outline-prompt",
    shortName: "AI Course Outline Prompt",
    tagline:
      "Map a multi-week course to topics, activities, and assessment evidence.",
    description:
      "Free AI course outline prompt. Provide CLOs and weeks, then open a week-by-week plan in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai course outline prompt, syllabus generator prompt, 16 week course plan chatgpt, curriculum prompt",
    related: [
      "ai-lesson-plan-prompt",
      "ai-learning-outcomes-prompt",
      "ai-assessment-redesign-prompt",
      "ai-quiz-generator-prompt",
    ],
    template: `Create a [WEEK COUNT]-week course plan.

Course: [COURSE NAME]
Level: [LEVEL]
Contact hours per week: [CONTACT HOURS]
CLOs:
[CLOS]
Assessment anchors: [ASSESSMENTS]
PLOs (if any): [PLOS]

For each week give: topic, learning outcome, beginner activity, assessment evidence.
Check workload and accessibility at a high level.
Do not invent required readings or institutional rules.`,
    defaults: {
      "WEEK COUNT": "16",
      "COURSE NAME": "Programming Fundamentals with Python",
      LEVEL: "first-year",
      "CONTACT HOURS": "3",
      CLOS:
        "CLO1: trace variables, conditions and loops. CLO2: write functions using lists and dictionaries. CLO3: test and debug a small program.",
      ASSESSMENTS: "midterm week 8; project week 15; final week 16",
      PLOS: "PLO-A problem solving; PLO-B programming practice",
    },
    howTo: [
      "Enter course name, weeks, and CLOs.",
      "Set assessment anchors such as midterm week.",
      "Open the prompt in your AI assistant.",
      "Review workload before publishing the syllabus.",
    ],
    faqs: sharedFaqs("course outline prompt"),
    benefits: [
      "Week-by-week evidence mapping",
      "CLO-aware planning",
      "No invented reading lists",
    ],
    guide: [
      "Build course outlines from outcomes, not filler weeks",
      "A course plan should map every week to outcomes and evidence. This prompt asks for CLOs, contact hours, and assessment anchors before generating the calendar.",
      "Paste approved CLOs exactly. Mark assessment weeks clearly. Open the prompt in your assistant, then reconcile the plan with your institution’s calendar and credit rules.",
      "Treat AI output as a draft. Faculty ownership remains with you. Do not invent copyrighted reading lists.",
    ],
  },
  {
    slug: "ai-learning-outcomes-prompt",
    shortName: "AI Learning Outcomes Prompt",
    tagline:
      "Rewrite vague goals into observable learning outcomes with evidence.",
    description:
      "Free AI learning outcomes prompt. Turn fuzzy goals into testable outcomes, then open the rewrite in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "learning outcomes prompt, bloom taxonomy prompt, clo rewrite chatgpt, observable outcomes ai",
    related: [
      "ai-course-outline-prompt",
      "ai-lesson-plan-prompt",
      "ai-assessment-redesign-prompt",
      "ai-rubric-feedback-prompt",
    ],
    template: `Rewrite these goals as observable learning outcomes.

Original goals:
[GOALS]

Context: [CONTEXT]
Constraints: use action verbs; include what evidence looks like; keep [COUNT] outcomes.
Optionally map outcomes to these PLOs: [PLOS]

Return each outcome with: verb + task + evidence example.
Do not map every outcome to every PLO.
Do not invent accreditation requirements.`,
    defaults: {
      GOALS: "Understand Python loops. Know functions. Be better at debugging.",
      CONTEXT: "first-year programming lab",
      COUNT: "3",
      PLOS: "problem solving; programming practice",
    },
    howTo: [
      "Paste vague goals into GOALS.",
      "Set how many outcomes you need.",
      "Open in your assistant and review evidence examples.",
      "Adopt only outcomes your assessments can support.",
    ],
    faqs: sharedFaqs("learning outcomes prompt"),
    benefits: [
      "Observable verbs over “understand”",
      "Evidence examples included",
      "Optional PLO mapping",
    ],
    guide: [
      "Make learning outcomes observable",
      "“Understand X” is hard to assess. This prompt asks for action verbs, tasks, and evidence examples so outcomes can guide teaching and marking.",
      "Paste the original fuzzy goals. Limit the count so each outcome is meaningful. Open the prompt in your assistant, then align assessments to the evidence you accept.",
      "Do not invent accreditation language. Keep mapping to PLOs selective and explainable.",
    ],
  },
  {
    slug: "ai-rubric-feedback-prompt",
    shortName: "AI Rubric Feedback Prompt",
    tagline:
      "Give evidence-based feedback against a rubric without assigning final grades.",
    description:
      "Free AI rubric feedback prompt. Supply rubric and anonymized work, then open structured feedback in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai rubric feedback prompt, grading feedback chatgpt, formative feedback prompt, education ai prompt",
    related: [
      "ai-assessment-redesign-prompt",
      "ai-lesson-plan-prompt",
      "ai-content-check-prompt",
      "ai-quiz-generator-prompt",
    ],
    template: `Using the published rubric and this authorized anonymized extract, identify:
- two strengths
- one evidence-based improvement
- one clarifying question

Rubric:
[RUBRIC]

Student extract:
[EXTRACT]

Rules:
- Quote or paraphrase evidence from the extract
- Do not rewrite the full submission
- Do not assign the final grade
- Do not invent institutional sanctions
- Tone: [TONE]`,
    defaults: {
      RUBRIC:
        "initialization 2, loop/return 4, tests 2, explanation 2 (total 10)",
      EXTRACT:
        "Student uses total=n so the function returns the last list item instead of a sum.",
      TONE: "supportive and specific",
    },
    howTo: [
      "Paste the rubric and an anonymized extract.",
      "Choose feedback tone.",
      "Open the prompt in your assistant.",
      "Edit the feedback before releasing it to students.",
    ],
    faqs: sharedFaqs("rubric feedback prompt"),
    benefits: [
      "Evidence-linked formative feedback",
      "Avoids premature final grades",
      "Designed for anonymized extracts",
    ],
    guide: [
      "Feedback that cites evidence, not vibes",
      "Formative feedback is stronger when it points to the work and the rubric. This prompt forbids rewriting the whole submission or inventing a final grade.",
      "Use an anonymized extract you are authorized to process. Open the prompt in your assistant, then personalize the clarifying question for the learner.",
      "Follow your institution’s AI and assessment policies. Keep identifiable student data out of public tools.",
    ],
  },
  {
    slug: "ai-assessment-redesign-prompt",
    shortName: "AI Assessment Redesign Prompt",
    tagline:
      "Review an assessment for clarity, AI boundaries, accessibility, and fairness.",
    description:
      "Free AI assessment redesign prompt. Critique a task for independence, clarity, and workload, then open improvements in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "assessment redesign prompt, ai academic integrity prompt, assignment redesign chatgpt",
    related: [
      "ai-rubric-feedback-prompt",
      "ai-course-outline-prompt",
      "ai-learning-outcomes-prompt",
      "ai-quiz-generator-prompt",
    ],
    template: `Review this proposed assessment for:
- evidence of independent learning
- clarity of AI-use boundaries
- accessibility
- workload
- marking fairness

Suggest one improvement for each issue found.
Do not invent institutional rules or sanctions.

ASSESSMENT BRIEF:
[BRIEF]`,
    defaults: {
      BRIEF:
        "Task: first-year Python students write sum_values with a loop. AI may explain errors but cannot write submitted code. Submit code, two tests, and an AI-use statement. Rubric: method 50%, tests 30%, explanation 20%.",
    },
    howTo: [
      "Paste the assessment brief.",
      "Open the prompt in your assistant.",
      "Adopt improvements that fit your policy.",
      "Publish revised AI-use boundaries to students.",
    ],
    faqs: sharedFaqs("assessment redesign prompt"),
    benefits: [
      "Checks AI boundaries and fairness",
      "One improvement per issue",
      "No invented sanctions",
    ],
    guide: [
      "Redesign assessments for a world with AI assistants",
      "Assessment briefs need clear AI boundaries, accessible instructions, and fair marking. This prompt reviews those dimensions without inventing penalties.",
      "Paste the full brief including rubric weights. Open it in your assistant, then reconcile suggestions with your academic integrity policy.",
      "Communicate final AI rules to students in writing. Do not rely on the model to invent institutional procedure.",
    ],
  },
  {
    slug: "ai-sop-draft-prompt",
    shortName: "AI SOP Draft Prompt",
    tagline:
      "Turn a procedure source into a draft SOP with roles, steps, and gaps marked.",
    description:
      "Free AI SOP draft prompt. Ground the draft in supplied procedure text and open a structured SOP in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai sop prompt, standard operating procedure chatgpt, process documentation prompt",
    related: [
      "ai-policy-draft-prompt",
      "ai-meeting-minutes-prompt",
      "ai-onboarding-checklist-prompt",
      "markdown-preview",
    ],
    template: `Using only the supplied approved procedure, create a draft SOP with:
purpose, scope, roles, numbered steps, required records, exceptions, and approval fields.

Cite each source section.
Mark gaps [TO CONFIRM].
If file tools are enabled in the assistant, request editable DOCX/PDF; otherwise provide structured content.

SOURCE:
[SOURCE]`,
    defaults: {
      SOURCE:
        "Registrar receives a request, checks the document list, and records missing items. Office head approves the completed draft before issue. No fee or turnaround time is stated.",
    },
    howTo: [
      "Paste the authorized procedure source.",
      "Open the prompt in your assistant.",
      "Keep every [TO CONFIRM] until owners fill it.",
      "Route the draft through normal approval.",
    ],
    faqs: sharedFaqs("SOP prompt"),
    benefits: [
      "Source-grounded SOP structure",
      "Visible gaps instead of invented policy",
      "Approval fields included",
    ],
    guide: [
      "Draft SOPs that show their sources and gaps",
      "Procedure drafts should cite the source and refuse to invent fees, timings, or approvals. This prompt forces [TO CONFIRM] markers for missing fields.",
      "Paste only authorized text. Open the prompt in your assistant, then send the draft through your normal review chain.",
      "Do not treat AI output as approved policy. Human sign-off remains required.",
    ],
  },
  {
    slug: "ai-spreadsheet-formula-prompt",
    shortName: "AI Spreadsheet Formula Prompt",
    tagline:
      "Get explainable spreadsheet formulas with tests and edge cases.",
    description:
      "Free AI spreadsheet formula prompt. Describe columns and goals, then open formula help in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "excel formula prompt, google sheets ai prompt, spreadsheet formula chatgpt, ai excel helper",
    related: [
      "ai-csv-generation-prompt",
      "ai-chart-analysis-prompt",
      "percentage-calculator",
      "csv-to-json",
    ],
    template: `Using this table schema, suggest a spreadsheet formula for [CELL].

Goal: [GOAL]
Schema / sample:
[SCHEMA]

Return:
- formula with cell references
- how to test it (3 normal tests, 2 edge cases)
- flags for blanks, text, negatives, and impossible values
- how to reconcile row results with control totals

Do not replace unknown values with zero.
Separate observations from causal explanations.`,
    defaults: {
      CELL: "D2",
      GOAL: "balance = entitlement in B2 minus used days in C2",
      SCHEMA: "Employee_ID,Entitled_days,Used_days\nE001,24,8\nE002,24,18\nE003,24,12",
    },
    howTo: [
      "Describe the target cell and goal.",
      "Paste a small schema or sample rows.",
      "Open the prompt in your assistant.",
      "Test formulas on copies before production sheets.",
    ],
    faqs: sharedFaqs("spreadsheet prompt"),
    benefits: [
      "Explainable formulas with tests",
      "Edge-case thinking built in",
      "No silent zero-filling",
    ],
    guide: [
      "Ask for spreadsheet help you can test",
      "Formula answers are only useful with cell references, tests, and edge cases. This prompt requires those outputs and forbids replacing unknowns with zero.",
      "Paste a minimal schema. Open the prompt in your assistant, then verify formulas on a copy of the workbook.",
      "Keep payroll or medical data out of public assistants. Use fictional samples when demonstrating.",
    ],
  },
  {
    slug: "ai-chart-analysis-prompt",
    shortName: "AI Chart Analysis Prompt",
    tagline:
      "Analyze a table with denominators, missing values, and labeled chart guidance.",
    description:
      "Free AI chart analysis prompt. Supply a table, then open denominator-aware analysis in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai chart analysis prompt, data visualization prompt, chatgpt chart insights, denominator check prompt",
    related: [
      "ai-spreadsheet-formula-prompt",
      "ai-csv-generation-prompt",
      "ai-research-brief-prompt",
      "percentage-calculator",
    ],
    template: `Analyze this table.

Compute [METRIC] by group and overall.
Check missing values, duplicates, and denominators.
Return:
1) summary table
2) labeled chart recommendation (chart type + axes)
3) three observations

Do not infer causes.
Overall check value if known: [OVERALL CHECK]

TABLE:
[TABLE]`,
    defaults: {
      METRIC: "enrolled ÷ applications",
      "OVERALL CHECK": "300 ÷ 600 = 50%",
      TABLE:
        "Department,Applications,Enrolled\nComputing,240,120\nBusiness,200,100\nEducation,160,80",
    },
    howTo: [
      "Paste the table and define the metric.",
      "Add an overall check if you have one.",
      "Open the prompt in your assistant.",
      "Validate calculations before publishing charts.",
    ],
    faqs: sharedFaqs("chart analysis prompt"),
    benefits: [
      "Denominator-aware analysis",
      "Chart recommendation included",
      "No invented causal stories",
    ],
    guide: [
      "A chart is only as good as its denominator",
      "Percentages without denominators mislead. This prompt forces missing-value checks, duplicates, and explicit overall reconciliation.",
      "Paste the table carefully. Open the prompt in your assistant, then rebuild the chart in your own tool with verified numbers.",
      "Do not ask the model to invent causes from a thin table. Keep interpretation separate from observation.",
    ],
  },
  {
    slug: "ai-data-anonymize-prompt",
    shortName: "AI Data Anonymize Prompt",
    tagline:
      "Transform authorized data into a teaching sample with documented changes.",
    description:
      "Free AI data anonymization prompt. Minimize identifiers and document every transformation before opening ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "data anonymization prompt, deidentify dataset ai, privacy preserving sample prompt",
    related: [
      "ai-csv-generation-prompt",
      "ai-sop-draft-prompt",
      "ai-policy-draft-prompt",
      "csv-to-json",
    ],
    template: `Transform this authorized dataset into a minimal teaching sample:
- remove direct identifiers
- generalize rare categories
- shift nonessential dates
- review small groups for re-identification risk

Report every transformation.
Do not claim anonymity is guaranteed.

AUTHORIZED ROW / SAMPLE:
[SAMPLE]`,
    defaults: {
      SAMPLE:
        "Name=Person A; ID=E001; department=Computing; job=only lab technician; absence date=8 December 2026; reason=medical.",
    },
    howTo: [
      "Paste only data you are authorized to transform.",
      "Open the prompt in your assistant.",
      "Review each reported transformation.",
      "Store the teaching sample separately from the source.",
    ],
    faqs: sharedFaqs("anonymization prompt"),
    benefits: [
      "Documents every transformation",
      "Flags re-identification risk",
      "No false anonymity claims",
    ],
    guide: [
      "Share the minimum authorized data",
      "Removing a name is not enough when a role is unique. This prompt asks for generalization, date shifting, and a transformation report without guaranteeing anonymity.",
      "Use only authorized samples. Open the prompt in your assistant, then have a human privacy review before publishing teaching data.",
      "Follow local privacy law and institutional policy. When in doubt, synthesize fictional rows instead.",
    ],
  },
  {
    slug: "ai-rewrite-prompt",
    shortName: "AI Rewrite Prompt",
    tagline:
      "Rewrite text with testable constraints on length, order, and unknowns.",
    description:
      "Free AI rewrite prompt. Set length and structure rules, then open a constrained rewrite in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai rewrite prompt, constrained rewrite chatgpt, edit text prompt, concise rewrite prompt",
    related: [
      "ai-content-check-prompt",
      "ai-accessibility-rewrite-prompt",
      "ai-email-draft-prompt",
      "word-counter",
    ],
    template: `Rewrite the text below.

Constraints:
- [LENGTH RULE]
- Put [PRIORITY] first
- Preserve [MUST PRESERVE]
- Keep unknowns visible as [TO CONFIRM]
- Tone: [TONE]

Do not invent details.

TEXT:
[TEXT]`,
    defaults: {
      "LENGTH RULE": "60 words or fewer",
      PRIORITY: "the room change",
      "MUST PRESERVE": "the date and time",
      TONE: "plain official English",
      TEXT:
        "The Python lab moves from Room A to Room B on 12 December 2026 at 10:00. Students must bring laptops. Signatory and reference number are unknown.",
    },
    howTo: [
      "Paste the source text.",
      "Set length, priority, and must-preserve items.",
      "Open in your assistant.",
      "Confirm unknowns before publishing.",
    ],
    faqs: sharedFaqs("rewrite prompt"),
    benefits: [
      "Testable rewrite constraints",
      "Unknowns stay visible",
      "Great for notices and briefs",
    ],
    guide: [
      "Refine with a testable instruction",
      "“Improve this” is not a testable brief. Length, priority order, and preserved facts make rewrites measurable.",
      "Fill the constraints first, then paste the text. Open the prompt in your assistant and check that every preserved fact survived.",
      "If the model invents a reference number or signatory, reject that output and remind it to use [TO CONFIRM].",
    ],
  },
  {
    slug: "ai-interview-brief-prompt",
    shortName: "AI Interview-First Brief Prompt",
    tagline:
      "Make AI ask clarifying questions before it produces the deliverable.",
    description:
      "Free AI interview-first prompt. Force clarifying questions before generation, then open the brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai clarifying questions prompt, interview first prompt, better chatgpt prompts, discovery questions ai",
    related: [
      "ai-lesson-plan-prompt",
      "ai-presentation-prompt",
      "ai-research-brief-prompt",
      "ai-rewrite-prompt",
    ],
    template: `Before making [DELIVERABLE], ask me [QUESTION COUNT] questions about:
[QUESTION TOPICS]

Ask one question at a time.
Wait for my answer before the next question.
After the questions, summarize my answers and only then produce the deliverable.
Do not invent answers.`,
    defaults: {
      DELIVERABLE: "a Python lesson plan",
      "QUESTION COUNT": "three",
      "QUESTION TOPICS":
        "what learners already know, lesson duration, and the skill they must demonstrate",
    },
    howTo: [
      "Name the deliverable and question topics.",
      "Open the prompt in your assistant.",
      "Answer each question one at a time.",
      "Approve the summary before the final draft.",
    ],
    faqs: sharedFaqs("interview-first prompt"),
    benefits: [
      "Stops premature drafting",
      "One question at a time",
      "Summary before deliverable",
    ],
    guide: [
      "Let AI interview you first",
      "Jumping straight to a draft wastes tokens when requirements are unclear. This prompt forces a short interview and a summary before production.",
      "Name the deliverable and the topics that matter. Open the prompt in your assistant and answer patiently. Correct the summary if it drifts.",
      "If the model starts drafting early, stop it and repeat the “one question at a time” rule.",
    ],
  },
  {
    slug: "ai-blog-outline-prompt",
    shortName: "AI Blog Outline Prompt",
    tagline:
      "Outline a blog post with search intent, headings, and evidence needs.",
    description:
      "Free AI blog outline prompt. Define topic and intent, then open a structured outline in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai blog outline prompt, seo blog outline chatgpt, content outline prompt",
    related: [
      "ai-seo-meta-prompt",
      "ai-content-check-prompt",
      "ai-newsletter-prompt",
      "meta-tag-preview",
    ],
    template: `Create a blog outline.

Topic: [TOPIC]
Primary audience: [AUDIENCE]
Search intent: [INTENT]
Primary keyword: [KEYWORD]
Length target: [LENGTH]

Return:
- working title options (5)
- H2/H3 outline
- notes on what evidence each section needs
- internal link ideas (generic, not invented URLs)
- FAQ candidates

Do not invent statistics or citations.`,
    defaults: {
      TOPIC: "how to compress images before publishing",
      AUDIENCE: "indie developers and content editors",
      INTENT: "informational how-to",
      KEYWORD: "compress images for web",
      LENGTH: "1,200 words",
    },
    howTo: [
      "Set topic, audience, intent, and keyword.",
      "Open the prompt in your assistant.",
      "Add real evidence where the outline asks for it.",
      "Draft in your editor and run a content check afterward.",
    ],
    faqs: sharedFaqs("blog outline prompt"),
    benefits: [
      "Intent-aware outline",
      "Evidence reminders per section",
      "FAQ candidates included",
    ],
    guide: [
      "Outline posts around intent and evidence",
      "Blog outlines should match search intent and mark where proof is required. This prompt forbids invented statistics.",
      "Fill keyword and audience carefully. Open the prompt in your assistant, then research the evidence notes before drafting.",
      "Use the SEO meta prompt after the draft exists. Preview titles with the meta tag tool on this site.",
    ],
  },
  {
    slug: "ai-seo-meta-prompt",
    shortName: "AI SEO Meta Prompt",
    tagline:
      "Draft title tags and meta descriptions with intent and character awareness.",
    description:
      "Free AI SEO meta prompt. Generate title and description candidates, then open them in ChatGPT, Claude, Grok, or Perplexity and preview locally.",
    keywords:
      "ai seo meta prompt, meta description generator prompt, title tag chatgpt, serp snippet prompt",
    related: [
      "meta-tag-preview",
      "ai-blog-outline-prompt",
      "character-counter",
      "ai-landing-page-copy-prompt",
    ],
    template: `Draft SEO metadata.

Page topic: [TOPIC]
Primary keyword: [KEYWORD]
Audience: [AUDIENCE]
Unique value: [VALUE]
Brand: [BRAND]

Return 5 title tag options (~50-60 characters) and 5 meta descriptions (~140-160 characters).
Each must be accurate, non-clickbait, and distinct.
Do not invent claims the page does not support.
Flag any option that may exceed typical SERP display width.`,
    defaults: {
      TOPIC: "free browser image compressor",
      KEYWORD: "image compressor",
      AUDIENCE: "developers and marketers",
      VALUE: "local processing, no signup, JPG/PNG/WebP",
      BRAND: "Ibrahim Tools",
    },
    howTo: [
      "Describe the page topic and unique value.",
      "Open the prompt in your assistant.",
      "Paste candidates into the meta tag preview tool.",
      "Pick the option that matches the real page content.",
    ],
    faqs: sharedFaqs("SEO meta prompt"),
    benefits: [
      "Multiple SERP candidates",
      "Claim-safe drafting",
      "Pairs with local meta preview",
    ],
    guide: [
      "Write metadata that matches the page you actually ship",
      "Title tags and descriptions should reflect real content. This prompt asks for multiple options and forbids unsupported claims.",
      "Fill the unique value from the live page. Open the prompt in your assistant, then verify length and clarity in the meta tag preview tool.",
      "Avoid keyword stuffing. Prefer the candidate that a human would click and that the page can fulfill.",
    ],
  },
  {
    slug: "ai-product-description-prompt",
    shortName: "AI Product Description Prompt",
    tagline:
      "Write product copy from features, proof, and audience without hype claims.",
    description:
      "Free AI product description prompt. Supply features and proof points, then open conversion-ready copy in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai product description prompt, ecommerce copy prompt, chatgpt product copy",
    related: [
      "ai-landing-page-copy-prompt",
      "ai-ad-copy-prompt",
      "ai-brand-voice-prompt",
      "ai-content-check-prompt",
    ],
    template: `Write a product description.

Product: [PRODUCT]
Audience: [AUDIENCE]
Features (only these): [FEATURES]
Proof points (only these): [PROOF]
Tone: [TONE]
Length: [LENGTH]
CTA: [CTA]

Return a short headline, one paragraph, and 4 bullets.
Do not invent certifications, discounts, or performance numbers.`,
    defaults: {
      PRODUCT: "browser-based image compressor",
      AUDIENCE: "developers shipping marketing sites",
      FEATURES: "JPG/PNG/WebP, quality slider, local processing, free",
      PROOF: "no account required; files stay in the browser",
      TONE: "practical and specific",
      LENGTH: "under 120 words plus bullets",
      CTA: "Open the compressor",
    },
    howTo: [
      "List only real features and proof.",
      "Set tone and CTA.",
      "Open the prompt in your assistant.",
      "Fact-check the copy before publishing.",
    ],
    faqs: sharedFaqs("product description prompt"),
    benefits: [
      "Feature-bounded copy",
      "Headline + paragraph + bullets",
      "No invented social proof",
    ],
    guide: [
      "Describe products with proof you can defend",
      "Product copy fails when models invent ratings or speed claims. This prompt accepts only supplied features and proof points.",
      "Keep the feature list short and true. Open the prompt in your assistant, then run a content check before publish.",
      "If legal review is required for claims, complete that review before going live.",
    ],
  },
  {
    slug: "ai-social-captions-prompt",
    shortName: "AI Social Captions Prompt",
    tagline:
      "Generate on-brand social captions with length limits and CTA variants.",
    description:
      "Free AI social captions prompt. Set platform and voice, then open caption options in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai social media captions prompt, linkedin caption chatgpt, twitter caption prompt",
    related: [
      "ai-brand-voice-prompt",
      "ai-newsletter-prompt",
      "character-counter",
      "ai-ad-copy-prompt",
    ],
    template: `Write social captions.

Platform: [PLATFORM]
Topic: [TOPIC]
Audience: [AUDIENCE]
Voice: [VOICE]
CTA: [CTA]
Facts allowed: [FACTS]
Count: [COUNT] variants
Length limit: [LIMIT]

Return captions only, numbered.
Do not invent metrics or fake urgency.
Hashtags: [HASHTAG RULE].`,
    defaults: {
      PLATFORM: "LinkedIn",
      TOPIC: "shipping a free browser QR code generator",
      AUDIENCE: "builders and marketers",
      VOICE: "direct, helpful, no hype",
      CTA: "try the free tool",
      FACTS: "runs locally in the browser; PNG download; no signup",
      COUNT: "5",
      LIMIT: "1,200 characters",
      "HASHTAG RULE": "max 3 relevant tags, optional",
    },
    howTo: [
      "Choose platform, voice, and length limit.",
      "List allowed facts only.",
      "Open the prompt in your assistant.",
      "Count characters before posting.",
    ],
    faqs: sharedFaqs("social captions prompt"),
    benefits: [
      "Platform-aware length",
      "Fact-bounded variants",
      "Optional hashtag control",
    ],
    guide: [
      "Write captions that respect platform limits and facts",
      "Social prompts should include length limits and forbidden invented metrics. This builder keeps those constraints explicit.",
      "Fill platform and allowed facts. Open the prompt in your assistant, then verify character counts with the character counter tool.",
      "Avoid pasting unpublished roadmaps into public models. Schedule posts from your own social tools.",
    ],
  },
  {
    slug: "ai-press-release-prompt",
    shortName: "AI Press Release Prompt",
    tagline:
      "Draft a press release skeleton with quotes marked for confirmation.",
    description:
      "Free AI press release prompt. Supply facts only, then open a structured release draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai press release prompt, chatgpt press release, media announcement prompt",
    related: [
      "ai-email-draft-prompt",
      "ai-product-description-prompt",
      "ai-content-check-prompt",
      "ai-seo-meta-prompt",
    ],
    template: `Draft a press release using only these facts.

Headline focus: [FOCUS]
Dateline: [DATELINE]
Facts: [FACTS]
Boilerplate: [BOILERPLATE]
Quote speaker: [SPEAKER] — mark quote as [TO CONFIRM] unless supplied: [QUOTE]

Structure: headline, deck, lead, body, quote, boilerplate, media contact placeholder.
Do not invent customer logos, funding amounts, or rankings.`,
    defaults: {
      FOCUS: "launch of a free local-first tools site",
      DATELINE: "Karachi, DATE [TO CONFIRM]",
      FACTS:
        "Ibrahim Tools offers free browser utilities; no signup; local processing for files and text",
      BOILERPLATE:
        "Muhammad Ibrahim builds software and technology products across blockchain, RWA, and AI.",
      SPEAKER: "Muhammad Ibrahim",
      QUOTE: "[TO CONFIRM]",
    },
    howTo: [
      "Enter only approved facts.",
      "Replace the quote or leave [TO CONFIRM].",
      "Open the prompt in your assistant.",
      "Legal/comms review before distribution.",
    ],
    faqs: sharedFaqs("press release prompt"),
    benefits: [
      "Classic release structure",
      "Blocks invented rankings",
      "Quote confirmation markers",
    ],
    guide: [
      "Draft releases that wait for real quotes and facts",
      "Press releases are high-risk for invented claims. This prompt requires a fact list and marks missing quotes for confirmation.",
      "Paste only approved facts. Open the prompt in your assistant, then route through communications review.",
      "Replace dateline and contact placeholders before sending to media.",
    ],
  },
  {
    slug: "ai-job-description-prompt",
    shortName: "AI Job Description Prompt",
    tagline:
      "Write inclusive job descriptions with responsibilities and must-have skills.",
    description:
      "Free AI job description prompt. Define role and requirements, then open a structured JD in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai job description prompt, chatgpt jd writer, hiring prompt template",
    related: [
      "ai-interview-questions-prompt",
      "ai-offer-email-prompt",
      "ai-accessibility-rewrite-prompt",
      "ai-rewrite-prompt",
    ],
    template: `Write a job description.

Role: [ROLE]
Team: [TEAM]
Location / mode: [LOCATION]
Level: [LEVEL]
Responsibilities: [RESPONSIBILITIES]
Must-have skills: [MUST HAVES]
Nice-to-haves: [NICE TO HAVES]
Benefits you may mention: [BENEFITS]

Return sections: about the role, responsibilities, requirements, nice-to-haves, how to apply.
Avoid biased language and unrealistic “unicorn” stacks.
Do not invent salary unless provided: [SALARY].`,
    defaults: {
      ROLE: "Full-stack engineer",
      TEAM: "product tools",
      LOCATION: "remote-friendly, overlapping EU/Asia hours",
      LEVEL: "mid-level",
      RESPONSIBILITIES:
        "ship browser tools, improve accessibility, maintain SEO prerender pipeline",
      "MUST HAVES": "TypeScript, React, solid testing habits, clear writing",
      "NICE TO HAVES": "Vite, Playwright, SEO experience",
      BENEFITS: "flexible hours; learning budget [TO CONFIRM]",
      SALARY: "[TO CONFIRM]",
    },
    howTo: [
      "Fill role, responsibilities, and must-haves.",
      "Leave salary as [TO CONFIRM] if unknown.",
      "Open the prompt in your assistant.",
      "Run an inclusive-language pass before posting.",
    ],
    faqs: sharedFaqs("job description prompt"),
    benefits: [
      "Clear must-have vs nice-to-have split",
      "Bias-aware drafting guidance",
      "Salary stays confirmable",
    ],
    guide: [
      "Write JDs people can actually evaluate themselves against",
      "Job descriptions should separate must-haves from nice-to-haves and avoid stacked unicorn requirements. This prompt keeps salary and benefits confirmable.",
      "List real responsibilities. Open the prompt in your assistant, then have hiring managers verify the requirements.",
      "Follow local employment advertising rules. Do not invent visa or benefit claims.",
    ],
  },
  {
    slug: "ai-cover-letter-prompt",
    shortName: "AI Cover Letter Prompt",
    tagline:
      "Draft a tailored cover letter from real experience bullets only.",
    description:
      "Free AI cover letter prompt. Supply role and evidence, then open a tailored draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai cover letter prompt, chatgpt cover letter, tailored application letter prompt",
    related: [
      "ai-resume-bullets-prompt",
      "ai-job-description-prompt",
      "ai-rewrite-prompt",
      "word-counter",
    ],
    template: `Draft a cover letter.

Target role: [ROLE]
Company: [COMPANY]
Why this company (facts only): [WHY]
Experience evidence (only these bullets): [EVIDENCE]
Tone: [TONE]
Length: [LENGTH]

Do not invent employers, degrees, or metrics.
Mark missing facts [TO CONFIRM].`,
    defaults: {
      ROLE: "Product engineer",
      COMPANY: "[COMPANY]",
      WHY: "they ship local-first developer tools",
      EVIDENCE:
        "Built 30+ browser utilities; improved SEO prerender; led privacy-by-default UX",
      TONE: "confident and specific",
      LENGTH: "under 300 words",
    },
    howTo: [
      "Paste only true experience evidence.",
      "Explain why this company with real facts.",
      "Open the prompt in your assistant.",
      "Edit voice so it sounds like you.",
    ],
    faqs: sharedFaqs("cover letter prompt"),
    benefits: [
      "Evidence-only drafting",
      "Blocks invented metrics",
      "Length-controlled",
    ],
    guide: [
      "Tailor letters without fabricating a career",
      "Cover letters should reuse real evidence. This prompt forbids invented employers and metrics.",
      "List proof bullets first. Open the prompt in your assistant, then rewrite in your own voice before sending.",
      "Never paste another person’s confidential achievements into a public model.",
    ],
  },
  {
    slug: "ai-resume-bullets-prompt",
    shortName: "AI Resume Bullets Prompt",
    tagline:
      "Rewrite resume bullets to emphasize impact without inventing metrics.",
    description:
      "Free AI resume bullets prompt. Improve clarity and impact from real notes, then open rewrites in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai resume bullets prompt, chatgpt resume rewrite, star method prompt",
    related: [
      "ai-cover-letter-prompt",
      "ai-job-description-prompt",
      "ai-rewrite-prompt",
      "character-counter",
    ],
    template: `Rewrite these resume bullets.

Target role: [ROLE]
Raw notes:
[NOTES]

Rules:
- Keep claims truthful
- Prefer verb + task + outcome
- Do not invent metrics; if a number is unknown use qualitative outcomes or [TO CONFIRM]
- Return [COUNT] polished bullets
- Tone: [TONE]`,
    defaults: {
      ROLE: "engineering manager",
      NOTES:
        "ran tools site rebuild; added prerender SEO; cut broken internal links during QA",
      COUNT: "5",
      TONE: "concise and factual",
    },
    howTo: [
      "Paste raw accomplishment notes.",
      "Set the target role.",
      "Open the prompt in your assistant.",
      "Replace [TO CONFIRM] with verified numbers only.",
    ],
    faqs: sharedFaqs("resume bullets prompt"),
    benefits: [
      "Impact-focused bullets",
      "No fabricated metrics",
      "Role-targeted rewrites",
    ],
    guide: [
      "Polish resume bullets without lying with numbers",
      "Resume prompts often invent percentages. This template forbids fabricated metrics and keeps unknowns visible.",
      "Paste honest notes. Open the prompt in your assistant, then verify every quantitative claim against your records.",
      "Match bullets to the target role without erasing transferable skills.",
    ],
  },
  {
    slug: "ai-code-review-prompt",
    shortName: "AI Code Review Prompt",
    tagline:
      "Request a structured code review for bugs, tests, and maintainability.",
    description:
      "Free AI code review prompt. Paste a diff or snippet, then open a structured review in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai code review prompt, chatgpt code review, pull request review prompt",
    related: [
      "ai-unit-test-prompt",
      "ai-bug-report-prompt",
      "ai-regex-helper-prompt",
      "json-formatter",
    ],
    template: `Review this code as a senior engineer.

Language / stack: [STACK]
Goal of the change: [GOAL]
Risk areas to watch: [RISKS]

Return:
1) summary
2) blocking issues
3) non-blocking suggestions
4) test gaps
5) questions for the author

Do not rewrite the entire file unless a blocking bug needs a minimal patch.
Assume secrets in code are accidental — flag them.

CODE:
[CODE]`,
    defaults: {
      STACK: "TypeScript + React",
      GOAL: "add placeholder editing for AI prompt tools",
      RISKS: "XSS via rendered prompt, leaking private inputs, broken SEO routes",
      CODE: "Paste a function or diff here. Remove secrets first.",
    },
    howTo: [
      "Paste a focused snippet or diff.",
      "Remove secrets and credentials first.",
      "Open the prompt in your assistant.",
      "Address blocking issues before merge.",
    ],
    faqs: sharedFaqs("code review prompt"),
    benefits: [
      "Blocking vs non-blocking split",
      "Test-gap emphasis",
      "Secret-flagging reminder",
    ],
    guide: [
      "Use AI review as a second pair of eyes",
      "Code review prompts should ask for severity ordering and test gaps, not only style nits. This template keeps the response structured.",
      "Paste the smallest relevant diff. Open the prompt in your assistant, then verify suggested patches before applying them.",
      "Never paste production secrets. Prefer private models for proprietary code when policy requires it.",
    ],
  },
  {
    slug: "ai-unit-test-prompt",
    shortName: "AI Unit Test Prompt",
    tagline:
      "Generate unit tests with cases, edge conditions, and fixtures.",
    description:
      "Free AI unit test prompt. Describe the function and framework, then open test drafts in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai unit test prompt, chatgpt jest tests, vitest prompt, test generation prompt",
    related: [
      "ai-code-review-prompt",
      "ai-bug-report-prompt",
      "ai-regex-helper-prompt",
      "json-formatter",
    ],
    template: `Write unit tests.

Function / module under test: [TARGET]
Framework: [FRAMEWORK]
Behavior summary: [BEHAVIOR]
Known edge cases: [EDGES]

Return:
- happy-path tests
- edge-case tests
- failure/error tests
- suggested fixture data

Do not invent public APIs that are not described.
Keep tests deterministic.`,
    defaults: {
      TARGET: "fillPromptTemplate(template, values)",
      FRAMEWORK: "Vitest",
      BEHAVIOR: "replaces [PLACEHOLDERS] with values; leaves unknown keys intact",
      EDGES: "empty values, repeated placeholders, unicode text",
    },
    howTo: [
      "Describe the target and framework.",
      "List known edge cases.",
      "Open the prompt in your assistant.",
      "Run generated tests and delete weak ones.",
    ],
    faqs: sharedFaqs("unit test prompt"),
    benefits: [
      "Happy path + edges + failures",
      "Deterministic fixtures",
      "No invented APIs",
    ],
    guide: [
      "Generate tests you can run, not theater",
      "Useful generated tests cover happy paths, edges, and failures without inventing APIs. This prompt asks for deterministic fixtures.",
      "Describe the real function contract. Open the prompt in your assistant, then execute the tests in your repo.",
      "Delete assertions that only restate implementation details without protecting behavior.",
    ],
  },
  {
    slug: "ai-regex-helper-prompt",
    shortName: "AI Regex Helper Prompt",
    tagline:
      "Design, explain, and test regular expressions with sample strings.",
    description:
      "Free AI regex helper prompt. Provide match goals and samples, then open regex help in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai regex prompt, chatgpt regular expression, regex explainer prompt",
    related: [
      "ai-code-review-prompt",
      "ai-unit-test-prompt",
      "slug-generator",
      "remove-duplicate-lines",
    ],
    template: `Help with a regular expression.

Flavor: [FLAVOR]
Goal: [GOAL]
Should match:
[MATCHES]
Should not match:
[NON MATCHES]

Return:
1) regex
2) plain-English explanation
3) capture group notes
4) test table
5) failure modes

Prefer readable patterns over clever ones.
Warn about ReDoS risks when relevant.`,
    defaults: {
      FLAVOR: "JavaScript",
      GOAL: "capture [PLACEHOLDER] keys inside square brackets",
      MATCHES: "[TOPIC], [DUE DATE], [OWNER]",
      "NON MATCHES": "[] , [lowercase], (TOPIC)",
    },
    howTo: [
      "State regex flavor and goal.",
      "Provide match and non-match samples.",
      "Open the prompt in your assistant.",
      "Verify the pattern in your language’s regex tester.",
    ],
    faqs: sharedFaqs("regex prompt"),
    benefits: [
      "Match/non-match driven design",
      "Explanation + test table",
      "ReDoS caution",
    ],
    guide: [
      "Build regex from examples, not vibes",
      "Regex quality improves when match and non-match samples are supplied. This prompt requires both plus a test table.",
      "Fill samples carefully. Open the prompt in your assistant, then validate in your runtime before shipping.",
      "Beware catastrophic backtracking on user input. Prefer simple character classes when possible.",
    ],
  },
  {
    slug: "ai-sql-query-prompt",
    shortName: "AI SQL Query Prompt",
    tagline:
      "Draft SQL with schema context, constraints, and explanation.",
    description:
      "Free AI SQL query prompt. Provide schema and question, then open SQL help in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai sql prompt, chatgpt sql query, write sql from schema prompt",
    related: [
      "ai-spreadsheet-formula-prompt",
      "ai-csv-generation-prompt",
      "json-formatter",
      "ai-code-review-prompt",
    ],
    template: `Write SQL for this question.

Dialect: [DIALECT]
Schema:
[SCHEMA]
Question: [QUESTION]
Constraints: [CONSTRAINTS]

Return:
- SQL
- short explanation
- indexes that would help (optional)
- risky assumptions marked [TO CONFIRM]

Do not invent tables or columns.`,
    defaults: {
      DIALECT: "PostgreSQL",
      SCHEMA:
        "orders(id, customer_id, total_cents, created_at); customers(id, email, country)",
      QUESTION: "monthly revenue by country for the last 6 months",
      CONSTRAINTS: "exclude test customers where email ends with +test@",
    },
    howTo: [
      "Paste the real schema names.",
      "State the question and constraints.",
      "Open the prompt in your assistant.",
      "Run SQL on a read-only replica after review.",
    ],
    faqs: sharedFaqs("SQL prompt"),
    benefits: [
      "Schema-bound SQL",
      "Assumptions stay visible",
      "Dialect-aware drafting",
    ],
    guide: [
      "Ask for SQL that respects your real schema",
      "SQL generation invents columns when schema context is missing. This prompt forbids invented tables and marks assumptions.",
      "Paste accurate schema. Open the prompt in your assistant, then EXPLAIN/ANALYZE on a safe environment.",
      "Never paste production credentials or full customer dumps into public models.",
    ],
  },
  {
    slug: "ai-api-docs-prompt",
    shortName: "AI API Docs Prompt",
    tagline:
      "Generate API documentation drafts from endpoints and examples.",
    description:
      "Free AI API docs prompt. Supply endpoints and payloads, then open documentation drafts in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai api documentation prompt, openai style docs prompt, chatgpt openapi docs",
    related: [
      "ai-code-review-prompt",
      "json-formatter",
      "ai-bug-report-prompt",
      "markdown-preview",
    ],
    template: `Draft API documentation.

API name: [API NAME]
Auth: [AUTH]
Endpoints:
[ENDPOINTS]
Error model: [ERRORS]
Example request/response:
[EXAMPLES]

Return Markdown docs with overview, auth, endpoints, errors, and examples.
Do not invent fields not present in the examples.
Mark unknowns [TO CONFIRM].`,
    defaults: {
      "API NAME": "Tools Search Index",
      AUTH: "none (public read)",
      ENDPOINTS: "GET /search-index.json — returns title, url, description, type",
      ERRORS: "standard HTTP errors from static hosting",
      EXAMPLES:
        '{"url":"https://tools.ibrahimwali.com/json-formatter","title":"JSON Formatter","type":"tool"}',
    },
    howTo: [
      "List real endpoints and examples.",
      "Open the prompt in your assistant.",
      "Preview Markdown locally if useful.",
      "Confirm unknowns with the API owners.",
    ],
    faqs: sharedFaqs("API docs prompt"),
    benefits: [
      "Markdown-ready structure",
      "Example-bound fields",
      "Auth and errors included",
    ],
    guide: [
      "Document APIs from examples you actually return",
      "API docs drift when models invent fields. This prompt requires endpoint lists and examples and marks unknowns.",
      "Paste real payloads. Open the prompt in your assistant, then keep docs in sync with contract tests.",
      "Do not paste private staging tokens into public assistants.",
    ],
  },
  {
    slug: "ai-bug-report-prompt",
    shortName: "AI Bug Report Prompt",
    tagline:
      "Turn messy notes into a reproducible bug report with expected vs actual.",
    description:
      "Free AI bug report prompt. Capture steps and environment, then open a clean report in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai bug report prompt, chatgpt issue template, reproducible bug writeup",
    related: [
      "ai-code-review-prompt",
      "ai-unit-test-prompt",
      "ai-user-story-prompt",
      "ai-email-draft-prompt",
    ],
    template: `Rewrite these notes into a bug report.

Environment: [ENVIRONMENT]
Severity guess: [SEVERITY]
Notes:
[NOTES]

Return sections: summary, steps to reproduce, expected, actual, environment, attachments needed, open questions.
Do not invent stack traces or error codes.
Mark missing details [TO CONFIRM].`,
    defaults: {
      ENVIRONMENT: "macOS, Chrome latest, production",
      SEVERITY: "medium",
      NOTES:
        "opening /blog/some-slug directly shows not found sometimes after deploy; works after visiting home",
    },
    howTo: [
      "Paste raw notes and environment.",
      "Open the prompt in your assistant.",
      "Fill [TO CONFIRM] with real traces.",
      "File the report in your tracker.",
    ],
    faqs: sharedFaqs("bug report prompt"),
    benefits: [
      "Repro-first structure",
      "No invented stack traces",
      "Clear expected vs actual",
    ],
    guide: [
      "File bugs others can reproduce",
      "Useful bug reports separate expected from actual and list environment details. This prompt forbids invented stack traces.",
      "Paste what you observed. Open the prompt in your assistant, then attach real logs before assigning engineers.",
      "Redact tokens and personal data from screenshots and traces.",
    ],
  },
  {
    slug: "ai-user-story-prompt",
    shortName: "AI User Story Prompt",
    tagline:
      "Write user stories with acceptance criteria and edge cases.",
    description:
      "Free AI user story prompt. Describe the outcome, then open INVEST-style stories in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai user story prompt, acceptance criteria chatgpt, agile story prompt",
    related: [
      "ai-bug-report-prompt",
      "ai-interview-questions-prompt",
      "ai-presentation-prompt",
      "ai-rewrite-prompt",
    ],
    template: `Write a user story.

Persona: [PERSONA]
Goal: [GOAL]
Benefit: [BENEFIT]
Scope constraints: [CONSTRAINTS]

Return:
- story in “As a… I want… So that…”
- acceptance criteria (Given/When/Then)
- edge cases
- out-of-scope list

Do not invent analytics events or API fields.
Mark unknowns [TO CONFIRM].`,
    defaults: {
      PERSONA: "content editor",
      GOAL: "fill placeholders in an AI prompt and open ChatGPT in one click",
      BENEFIT: "I can reuse proven prompts without rewriting them",
      CONSTRAINTS: "no accounts; prompt editing stays in-browser until open",
    },
    howTo: [
      "Define persona, goal, and benefit.",
      "Open the prompt in your assistant.",
      "Review acceptance criteria with the team.",
      "Ticket only what is in scope.",
    ],
    faqs: sharedFaqs("user story prompt"),
    benefits: [
      "Acceptance criteria included",
      "Edge cases and out-of-scope",
      "No invented telemetry",
    ],
    guide: [
      "Write stories that QA can test",
      "User stories need acceptance criteria and edges. This prompt asks for Given/When/Then and an out-of-scope list.",
      "Keep the persona concrete. Open the prompt in your assistant, then refine with engineering before sprint commit.",
      "Avoid packing multiple goals into one story.",
    ],
  },
  {
    slug: "ai-competitive-analysis-prompt",
    shortName: "AI Competitive Analysis Prompt",
    tagline:
      "Compare competitors with criteria you define and sources you must verify.",
    description:
      "Free AI competitive analysis prompt. Set criteria and rivals, then open a comparison brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai competitive analysis prompt, competitor research chatgpt, market comparison prompt",
    related: [
      "ai-swot-prompt",
      "ai-research-brief-prompt",
      "ai-pitch-deck-prompt",
      "ai-fact-check-prompt",
    ],
    template: `Create a competitive comparison.

Our product: [PRODUCT]
Competitors: [COMPETITORS]
Criteria: [CRITERIA]
Audience decision: [DECISION]

Return a table plus narrative summary.
For each claim, mark [NEEDS SOURCE] unless I supplied the fact below.
Known facts: [FACTS]
Do not invent funding, traffic, or customer logos.`,
    defaults: {
      PRODUCT: "Ibrahim Tools — free local browser utilities",
      COMPETITORS: "generic online tool portals that require uploads",
      CRITERIA: "privacy, price, SEO depth, tool breadth, speed to first value",
      DECISION: "whether to emphasize privacy-first positioning",
      FACTS: "our tools process inputs locally; no signup; guides per tool",
    },
    howTo: [
      "Name competitors and criteria.",
      "Add only verified facts.",
      "Open the prompt in your assistant.",
      "Source every [NEEDS SOURCE] cell before sharing.",
    ],
    faqs: sharedFaqs("competitive analysis prompt"),
    benefits: [
      "Criteria-driven table",
      "Source markers for claims",
      "No invented logos or funding",
    ],
    guide: [
      "Compare competitors without hallucinated market data",
      "Competitive briefs go wrong when models invent traffic or funding. This prompt marks unsourced claims explicitly.",
      "List criteria that matter to your decision. Open the prompt in your assistant, then verify every external claim.",
      "Update the brief when a competitor changes pricing or privacy posture.",
    ],
  },
  {
    slug: "ai-swot-prompt",
    shortName: "AI SWOT Prompt",
    tagline:
      "Produce a SWOT grounded in supplied facts, not generic filler.",
    description:
      "Free AI SWOT prompt. Provide facts about your product, then open a grounded SWOT in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai swot analysis prompt, chatgpt swot, strategy prompt template",
    related: [
      "ai-competitive-analysis-prompt",
      "ai-okr-prompt",
      "ai-pitch-deck-prompt",
      "ai-research-brief-prompt",
    ],
    template: `Create a SWOT analysis.

Subject: [SUBJECT]
Known facts (only these): [FACTS]
Decision this SWOT should inform: [DECISION]

Return strengths, weaknesses, opportunities, threats with short evidence notes.
Do not invent market sizes.
Mark speculative items clearly as hypotheses.`,
    defaults: {
      SUBJECT: "Ibrahim Tools AI prompt library",
      FACTS:
        "50+ prompt pages; placeholder editing; open-in-assistant buttons; existing SEO prerender pipeline",
      DECISION: "whether to prioritize more prompts or deeper guides next",
    },
    howTo: [
      "List known facts only.",
      "State the decision the SWOT informs.",
      "Open the prompt in your assistant.",
      "Separate hypotheses from evidence before acting.",
    ],
    faqs: sharedFaqs("SWOT prompt"),
    benefits: [
      "Fact-bounded SWOT",
      "Decision-linked framing",
      "Hypothesis labeling",
    ],
    guide: [
      "Run SWOT from facts you already trust",
      "Generic SWOT output is useless. This prompt binds the analysis to supplied facts and the decision at stake.",
      "Write the decision first. Open the prompt in your assistant, then challenge every threat that lacks evidence.",
      "Revisit SWOT after major launches; do not treat it as permanent strategy.",
    ],
  },
  {
    slug: "ai-customer-support-prompt",
    shortName: "AI Customer Support Prompt",
    tagline:
      "Draft support replies with empathy, steps, and escalation rules.",
    description:
      "Free AI customer support prompt. Paste the issue and policy limits, then open a reply draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai customer support prompt, helpdesk reply chatgpt, support email prompt",
    related: [
      "ai-email-draft-prompt",
      "ai-faq-generator-prompt",
      "ai-rewrite-prompt",
      "ai-content-check-prompt",
    ],
    template: `Draft a customer support reply.

Channel: [CHANNEL]
Customer issue: [ISSUE]
Verified facts / troubleshooting steps: [STEPS]
Policy limits: [POLICY]
Tone: [TONE]

Return a reply that:
- acknowledges the issue
- gives numbered steps
- states what you cannot do
- offers escalation path: [ESCALATION]

Do not invent refunds, credits, or timelines unless listed in policy.`,
    defaults: {
      CHANNEL: "email",
      ISSUE: "image compressor preview looks blank on Safari",
      STEPS:
        "confirm file type; try smaller image; hard refresh; share browser version",
      POLICY: "no paid plans; best-effort free tool; no SLA",
      TONE: "warm and precise",
      ESCALATION: "reply with browser version and a non-sensitive sample description",
    },
    howTo: [
      "Paste the issue and verified steps.",
      "State policy limits clearly.",
      "Open the prompt in your assistant.",
      "Send from your support mailbox after review.",
    ],
    faqs: sharedFaqs("support prompt"),
    benefits: [
      "Empathy + steps + limits",
      "No invented refunds",
      "Escalation path included",
    ],
    guide: [
      "Support replies that stay inside policy",
      "Support drafts often overpromise. This prompt requires verified steps and forbids invented refunds or timelines.",
      "Fill policy limits every time. Open the prompt in your assistant, then personalize with the customer’s name and ticket details offline.",
      "Keep private account data out of public models.",
    ],
  },
  {
    slug: "ai-faq-generator-prompt",
    shortName: "AI FAQ Generator Prompt",
    tagline:
      "Generate FAQs from product facts for help centers and SEO pages.",
    description:
      "Free AI FAQ generator prompt. Supply product facts, then open FAQ drafts in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai faq generator prompt, chatgpt faq, help center faq prompt",
    related: [
      "ai-customer-support-prompt",
      "ai-seo-meta-prompt",
      "ai-product-description-prompt",
      "ai-content-check-prompt",
    ],
    template: `Generate an FAQ.

Product: [PRODUCT]
Audience: [AUDIENCE]
Facts you may use: [FACTS]
Number of Q&A pairs: [COUNT]
Tone: [TONE]

Each answer must be accurate to the facts.
If a common question cannot be answered from facts, include it with answer [TO CONFIRM].
Do not invent pricing tiers or security certifications.`,
    defaults: {
      PRODUCT: "Ibrahim Tools",
      AUDIENCE: "first-time visitors",
      FACTS:
        "free browser tools; local processing; optional consent analytics; guides for each tool; AI prompts open external assistants",
      COUNT: "8",
      TONE: "plain and reassuring",
    },
    howTo: [
      "List product facts exhaustively.",
      "Choose how many FAQs you need.",
      "Open the prompt in your assistant.",
      "Confirm every [TO CONFIRM] before publishing.",
    ],
    faqs: sharedFaqs("FAQ prompt"),
    benefits: [
      "Fact-bounded Q&A",
      "SEO-friendly FAQ candidates",
      "Unknowns stay marked",
    ],
    guide: [
      "Build FAQs from facts, then confirm the gaps",
      "FAQ generators invent policies when facts are thin. This prompt requires a fact list and marks unanswerable items.",
      "Write facts first. Open the prompt in your assistant, then publish only confirmed answers.",
      "Reuse strong FAQs in schema markup only when they match visible page content.",
    ],
  },
  {
    slug: "ai-newsletter-prompt",
    shortName: "AI Newsletter Prompt",
    tagline:
      "Draft a newsletter issue with hook, sections, and a single CTA.",
    description:
      "Free AI newsletter prompt. Set audience and sections, then open a draft issue in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai newsletter prompt, chatgpt newsletter draft, email newsletter outline",
    related: [
      "ai-social-captions-prompt",
      "ai-blog-outline-prompt",
      "ai-email-draft-prompt",
      "character-counter",
    ],
    template: `Draft a newsletter issue.

Audience: [AUDIENCE]
Issue goal: [GOAL]
Sections to include: [SECTIONS]
CTA: [CTA]
Facts / links allowed: [FACTS]
Tone: [TONE]
Length: [LENGTH]

Return subject lines (5), preview text (3), and the body.
Do not invent links or statistics.`,
    defaults: {
      AUDIENCE: "builders who like practical AI and web tools",
      GOAL: "introduce the new AI prompt tools collection",
      SECTIONS: "hook, 3 featured prompts, tip of the week, CTA",
      CTA: "explore AI prompts on tools.ibrahimwali.com",
      FACTS:
        "50+ prompts; editable placeholders; open in ChatGPT/Claude/Grok/Perplexity",
      TONE: "friendly and specific",
      LENGTH: "under 400 words",
    },
    howTo: [
      "Set goal, sections, and CTA.",
      "List only real links/facts.",
      "Open the prompt in your assistant.",
      "Send through your email provider after review.",
    ],
    faqs: sharedFaqs("newsletter prompt"),
    benefits: [
      "Subject + preview + body",
      "Single clear CTA",
      "No invented links",
    ],
    guide: [
      "Ship newsletters with one job and one CTA",
      "Newsletter drafts wander without a goal and CTA. This prompt locks sections and forbids invented links.",
      "Fill allowed facts carefully. Open the prompt in your assistant, then test links before send.",
      "Keep personal subscriber data in your ESP, not in a public chat prompt.",
    ],
  },
  {
    slug: "ai-translation-tone-prompt",
    shortName: "AI Translation Tone Prompt",
    tagline:
      "Translate while preserving meaning, constraints, and formal tone.",
    description:
      "Free AI translation prompt with tone control. Set languages and rules, then open translation help in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai translation prompt, chatgpt translate with tone, bilingual rewrite prompt",
    related: [
      "ai-rewrite-prompt",
      "ai-email-draft-prompt",
      "ai-accessibility-rewrite-prompt",
      "word-counter",
    ],
    template: `Translate and adapt the text.

Source language: [SOURCE LANG]
Target language: [TARGET LANG]
Tone: [TONE]
Must preserve: [PRESERVE]
Audience: [AUDIENCE]

First, repeat back critical entities (names, dates, numbers) for confirmation.
Then provide the translation.
Keep unknowns as [TO CONFIRM].
Do not send messages on my behalf.

TEXT:
[TEXT]`,
    defaults: {
      "SOURCE LANG": "English",
      "TARGET LANG": "Urdu",
      TONE: "formal and clear",
      PRESERVE: "dates, room names, and action verbs",
      AUDIENCE: "university staff",
      TEXT:
        "The Python lab moves from Room A to Room B on 12 December 2026 at 10:00. Students must bring laptops.",
    },
    howTo: [
      "Set source/target languages and tone.",
      "Paste the text to translate.",
      "Open the prompt in your assistant.",
      "Verify names, dates, and numbers before use.",
    ],
    faqs: sharedFaqs("translation prompt"),
    benefits: [
      "Entity confirmation first",
      "Tone-aware adaptation",
      "Unknowns remain visible",
    ],
    guide: [
      "Translate with confirmation, not silent drift",
      "Meaning drifts when models “improve” while translating. This prompt asks for entity confirmation before the translation.",
      "State what must be preserved. Open the prompt in your assistant, then have a bilingual reviewer check critical notices.",
      "For legal or medical text, use qualified human translators.",
    ],
  },
  {
    slug: "ai-summarize-prompt",
    shortName: "AI Summarize Prompt",
    tagline:
      "Summarize long text with length, audience, and faithfulness rules.",
    description:
      "Free AI summarize prompt. Paste source text, set length, then open a faithful summary in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai summarize prompt, chatgpt summary, concise summary prompt template",
    related: [
      "ai-action-items-prompt",
      "ai-content-check-prompt",
      "ai-research-brief-prompt",
      "word-counter",
    ],
    template: `Summarize the source for [AUDIENCE].

Length: [LENGTH]
Format: [FORMAT]
Rules: stay faithful; no new facts; mark uncertainty [UNCERTAIN]; include [MUST INCLUDE] if present.

SOURCE:
[SOURCE]`,
    defaults: {
      AUDIENCE: "executives who will not read the full doc",
      LENGTH: "120 words",
      FORMAT: "bullet summary + one-sentence bottom line",
      "MUST INCLUDE": "decisions and deadlines",
      SOURCE: "Paste the document or notes to summarize.",
    },
    howTo: [
      "Paste the source text.",
      "Set audience, length, and format.",
      "Open the prompt in your assistant.",
      "Spot-check claims against the source.",
    ],
    faqs: sharedFaqs("summarize prompt"),
    benefits: [
      "Faithfulness rules built in",
      "Flexible output formats",
      "Uncertainty markers",
    ],
    guide: [
      "Summarize without smuggling in new claims",
      "Summaries often introduce facts that were never in the source. This prompt forbids new facts and marks uncertainty.",
      "Paste the full section you need condensed. Open the prompt in your assistant, then verify deadlines and names.",
      "For very long sources, summarize in chunks and then merge.",
    ],
  },
  {
    slug: "ai-action-items-prompt",
    shortName: "AI Action Items Prompt",
    tagline:
      "Extract actions, owners, and due dates into a clean tracker table.",
    description:
      "Free AI action items prompt. Paste notes, then open a structured action table in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai action items prompt, extract todos chatgpt, meeting actions prompt",
    related: [
      "ai-meeting-minutes-prompt",
      "ai-csv-generation-prompt",
      "ai-summarize-prompt",
      "remove-duplicate-lines",
    ],
    template: `Extract decisions, actions, owners, and due dates into a table.

Columns: Action | Owner | Due date | Notes
Mark unclear words [CHECK AUDIO] and missing dates [TO CONFIRM].
List undecided matters separately.
Do not infer agreement.

SOURCE:
[SOURCE]`,
    defaults: {
      SOURCE:
        "Registrar will update the transcript checklist by 11 December 2026. Finance will check fee wording by 12 December 2026. Online payment was discussed; no decision was made.",
    },
    howTo: [
      "Paste meeting or call notes.",
      "Open the prompt in your assistant.",
      "Confirm owners and dates.",
      "Import the table into your tracker.",
    ],
    faqs: sharedFaqs("action items prompt"),
    benefits: [
      "Table-ready extraction",
      "No inferred agreements",
      "Unclear audio markers",
    ],
    guide: [
      "Extract actions without inventing commitment",
      "Discussion is not approval. This prompt separates undecided matters and forbids inferred agreement.",
      "Paste notes as captured. Open the prompt in your assistant, then confirm every owner before assigning tickets.",
      "Use [CHECK AUDIO] when transcription is uncertain instead of guessing words.",
    ],
  },
  {
    slug: "ai-research-brief-prompt",
    shortName: "AI Research Brief Prompt",
    tagline:
      "Produce a research brief with questions, sources to seek, and open risks.",
    description:
      "Free AI research brief prompt. Define the question and scope, then open a research plan in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai research brief prompt, chatgpt research plan, literature brief prompt",
    related: [
      "ai-fact-check-prompt",
      "ai-competitive-analysis-prompt",
      "ai-summarize-prompt",
      "ai-blog-outline-prompt",
    ],
    template: `Create a research brief.

Question: [QUESTION]
Context: [CONTEXT]
Scope: [SCOPE]
Deadline: [DEADLINE]
Audience: [AUDIENCE]

Return:
1) clarified question
2) sub-questions
3) source types to consult
4) method outline
5) risks / biases
6) deliverable shape

Do not invent citations.
Mark claims needing evidence [NEEDS SOURCE].`,
    defaults: {
      QUESTION: "How should local-first web tools communicate privacy to non-experts?",
      CONTEXT: "tools.ibrahimwali.com expanding into AI prompt pages",
      SCOPE: "public UX patterns and privacy copy; last 5 years",
      DEADLINE: "one week",
      AUDIENCE: "solo founder / builder",
    },
    howTo: [
      "Write the research question and scope.",
      "Open the prompt in your assistant.",
      "Collect real sources for each [NEEDS SOURCE].",
      "Deliver in the requested shape.",
    ],
    faqs: sharedFaqs("research brief prompt"),
    benefits: [
      "Question clarification first",
      "Bias and risk section",
      "No fake citations",
    ],
    guide: [
      "Plan research before asking for answers",
      "Jumping to conclusions skips method. This brief asks for sub-questions, source types, and risks without inventing citations.",
      "Tighten scope and deadline. Open the prompt in your assistant, then do the actual source gathering.",
      "Prefer Perplexity or similar tools when you need retrieval, then verify primary sources yourself.",
    ],
  },
  {
    slug: "ai-pitch-deck-prompt",
    shortName: "AI Pitch Deck Prompt",
    tagline:
      "Outline a pitch deck narrative with problem, wedge, and ask.",
    description:
      "Free AI pitch deck prompt. Supply traction facts only, then open a deck narrative in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai pitch deck prompt, startup pitch chatgpt, investor deck outline prompt",
    related: [
      "ai-presentation-prompt",
      "ai-swot-prompt",
      "ai-competitive-analysis-prompt",
      "ai-landing-page-copy-prompt",
    ],
    template: `Outline a pitch deck.

One-liner: [ONE LINER]
Problem: [PROBLEM]
Audience: [AUDIENCE]
Solution: [SOLUTION]
Wedge: [WEDGE]
Traction facts (only these): [TRACTION]
Business model: [MODEL]
Ask: [ASK]
Slide count: [SLIDES]

Return slide titles, bullets, and speaker notes.
Do not invent revenue, users, or logos.
Mark gaps [TO CONFIRM].`,
    defaults: {
      "ONE LINER": "Local-first free tools that respect privacy and teach as you work",
      PROBLEM: "online utilities force uploads and bury instructions",
      AUDIENCE: "developers, students, and operators",
      SOLUTION: "browser tools + guides + AI prompt launchers",
      WEDGE: "SEO-complete free tools with transparent local processing",
      TRACTION: "31+ utility tools shipping; new AI prompt category launching",
      MODEL: "free tools; brand/portfolio lead-gen [TO CONFIRM]",
      ASK: "feedback and distribution partners [TO CONFIRM]",
      SLIDES: "10",
    },
    howTo: [
      "Fill problem, wedge, and real traction only.",
      "Open the prompt in your assistant.",
      "Move outline into slides.",
      "Confirm every financial claim offline.",
    ],
    faqs: sharedFaqs("pitch deck prompt"),
    benefits: [
      "Investor-style narrative",
      "Traction fact locking",
      "Speaker notes included",
    ],
    guide: [
      "Pitch with a wedge and verified traction",
      "Pitch decks collapse when traction is invented. This prompt accepts only supplied traction facts and marks gaps.",
      "Write a sharp wedge. Open the prompt in your assistant, then design slides visually in your deck tool.",
      "Practice speaker notes aloud. Remove slides that do not support the ask.",
    ],
  },
  {
    slug: "ai-landing-page-copy-prompt",
    shortName: "AI Landing Page Copy Prompt",
    tagline:
      "Draft landing page hero, proof, and CTA sections from real offers.",
    description:
      "Free AI landing page copy prompt. Define offer and proof, then open section copy in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai landing page copy prompt, chatgpt landing page, conversion copy prompt",
    related: [
      "ai-product-description-prompt",
      "ai-seo-meta-prompt",
      "ai-ad-copy-prompt",
      "ai-brand-voice-prompt",
    ],
    template: `Write landing page copy.

Product: [PRODUCT]
Primary audience: [AUDIENCE]
Primary offer: [OFFER]
Proof points: [PROOF]
Objections to address: [OBJECTIONS]
Tone: [TONE]
CTA: [CTA]

Return: eyebrow, hero headline, subcopy, 3 benefit blocks, objection FAQ (3), final CTA.
Do not invent testimonials or metrics.`,
    defaults: {
      PRODUCT: "Ibrahim Tools AI Prompts",
      AUDIENCE: "builders who reuse prompts across ChatGPT/Claude/Grok",
      OFFER: "50+ free prompt pages with editable placeholders and open-in-assistant buttons",
      PROOF: "structured prompts; local editing; SEO pages; no signup",
      OBJECTIONS: "why not just use ChatGPT memory; privacy of prompt contents",
      TONE: "clear and energetic without hype",
      CTA: "Browse AI prompts",
    },
    howTo: [
      "Define offer, proof, and objections.",
      "Open the prompt in your assistant.",
      "Paste copy into your page builder.",
      "Preview SEO meta afterward.",
    ],
    faqs: sharedFaqs("landing page prompt"),
    benefits: [
      "Full-page section set",
      "Objection FAQ included",
      "No fake testimonials",
    ],
    guide: [
      "Write landing copy that matches the live offer",
      "Landing pages fail when proof is fabricated. This prompt requires real proof points and objections.",
      "Fill the offer precisely. Open the prompt in your assistant, then A/B only after analytics consent and measurement are ready.",
      "Keep the first viewport focused: brand, headline, subcopy, CTA.",
    ],
  },
  {
    slug: "ai-ad-copy-prompt",
    shortName: "AI Ad Copy Prompt",
    tagline:
      "Generate ad variants with offer, angle, and compliance constraints.",
    description:
      "Free AI ad copy prompt. Set channel and limits, then open compliant ad variants in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai ad copy prompt, chatgpt ads, google ads copy prompt, paid social prompt",
    related: [
      "ai-landing-page-copy-prompt",
      "ai-social-captions-prompt",
      "ai-product-description-prompt",
      "character-counter",
    ],
    template: `Write ad copy variants.

Channel: [CHANNEL]
Offer: [OFFER]
Angle: [ANGLE]
Audience: [AUDIENCE]
Must include: [MUST INCLUDE]
Must avoid: [MUST AVOID]
Count: [COUNT]
Length limits: [LIMITS]

Return primary texts / headlines / descriptions as required by the channel.
Do not invent discounts, guarantees, or medical claims.`,
    defaults: {
      CHANNEL: "Google Search RSA",
      OFFER: "free AI prompt tools with open-in-ChatGPT buttons",
      ANGLE: "stop rewriting the same prompt from scratch",
      AUDIENCE: "marketers and builders",
      "MUST INCLUDE": "free",
      "MUST AVOID": "guaranteed ranking, “best AI”, fake urgency",
      COUNT: "8 headlines, 4 descriptions",
      LIMITS: "headlines ~30 chars, descriptions ~90 chars",
    },
    howTo: [
      "Choose channel and length limits.",
      "Lock must-include and must-avoid rules.",
      "Open the prompt in your assistant.",
      "Check character limits before upload.",
    ],
    faqs: sharedFaqs("ad copy prompt"),
    benefits: [
      "Channel-aware limits",
      "Compliance avoid list",
      "Multiple variants",
    ],
    guide: [
      "Generate ads inside policy and character limits",
      "Ad copy needs channel limits and forbidden claims. This prompt encodes both.",
      "Set must-avoid carefully for your industry. Open the prompt in your assistant, then validate lengths with the character counter.",
      "Landing page and ad claim must match. Do not advertise features that are not live.",
    ],
  },
  {
    slug: "ai-brand-voice-prompt",
    shortName: "AI Brand Voice Prompt",
    tagline:
      "Create a reusable brand voice guide with examples and anti-patterns.",
    description:
      "Free AI brand voice prompt. Describe principles and samples, then open a voice guide in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai brand voice prompt, tone of voice guide chatgpt, brand writing prompt",
    related: [
      "ai-social-captions-prompt",
      "ai-landing-page-copy-prompt",
      "ai-rewrite-prompt",
      "ai-content-check-prompt",
    ],
    template: `Create a brand voice guide.

Brand: [BRAND]
Audience: [AUDIENCE]
Principles: [PRINCIPLES]
Words we like: [LIKE]
Words we avoid: [AVOID]
Sample paragraph to imitate: [SAMPLE]

Return: voice pillars, do/don't examples, rewrite samples, checklist for writers.
Do not invent awards or customers.`,
    defaults: {
      BRAND: "Ibrahim Tools",
      AUDIENCE: "builders who want less busywork",
      PRINCIPLES: "clear, practical, privacy-respecting, lightly warm",
      LIKE: "local, precise, useful, calm",
      AVOID: "disrupt, revolutionary, magical AI, hustle",
      SAMPLE:
        "Less busywork. More building. Free tools that keep your files on your device.",
    },
    howTo: [
      "List principles and avoid-words.",
      "Paste a sample paragraph you like.",
      "Open the prompt in your assistant.",
      "Share the guide with anyone writing for the brand.",
    ],
    faqs: sharedFaqs("brand voice prompt"),
    benefits: [
      "Pillars + do/don't examples",
      "Writer checklist included",
      "Anti-hype bias",
    ],
    guide: [
      "Codify voice so every page sounds intentional",
      "Brand voice guides need examples and anti-patterns, not adjectives alone. This prompt asks for both.",
      "Provide a real sample paragraph. Open the prompt in your assistant, then keep the guide short enough that people use it.",
      "Update the avoid-list when new clichés creep into drafts.",
    ],
  },
  {
    slug: "ai-interview-questions-prompt",
    shortName: "AI Interview Questions Prompt",
    tagline:
      "Generate role-specific interview questions with scoring notes.",
    description:
      "Free AI interview questions prompt. Define the role and competencies, then open a question set in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai interview questions prompt, hiring questions chatgpt, behavioral interview prompt",
    related: [
      "ai-job-description-prompt",
      "ai-rubric-feedback-prompt",
      "ai-user-story-prompt",
      "ai-performance-review-prompt",
    ],
    template: `Generate interview questions.

Role: [ROLE]
Level: [LEVEL]
Competencies: [COMPETENCIES]
Format mix: [MIX]
Count: [COUNT]

For each question include: what good answers show, a follow-up, and a red flag.
Avoid trivia that does not predict job performance.
Do not invent company confidential scenarios.`,
    defaults: {
      ROLE: "full-stack engineer",
      LEVEL: "mid",
      COMPETENCIES: "TypeScript, system design judgment, communication, ownership",
      MIX: "behavioral + practical scenario + collaboration",
      COUNT: "8",
    },
    howTo: [
      "Set role, level, and competencies.",
      "Open the prompt in your assistant.",
      "Calibrate scoring notes with the hiring panel.",
      "Ask the same core questions across candidates.",
    ],
    faqs: sharedFaqs("interview questions prompt"),
    benefits: [
      "Scoring guidance per question",
      "Follow-ups and red flags",
      "Predictive over trivia",
    ],
    guide: [
      "Interview for competencies, not gotchas",
      "Good interview kits include what strong answers show. This prompt builds that scoring layer in.",
      "Align competencies to the JD. Open the prompt in your assistant, then pilot the questions once internally.",
      "Keep candidate work samples confidential and authorized.",
    ],
  },
  {
    slug: "ai-performance-review-prompt",
    shortName: "AI Performance Review Prompt",
    tagline:
      "Draft balanced performance reviews from evidence notes only.",
    description:
      "Free AI performance review prompt. Paste evidence, then open a balanced draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai performance review prompt, chatgpt appraisal writeup, manager feedback prompt",
    related: [
      "ai-rubric-feedback-prompt",
      "ai-okr-prompt",
      "ai-rewrite-prompt",
      "ai-email-draft-prompt",
    ],
    template: `Draft a performance review.

Role: [ROLE]
Period: [PERIOD]
Evidence notes (only these): [EVIDENCE]
Goals for next period: [GOALS]
Tone: [TONE]

Return: summary, strengths, growth areas, next-period goals, closing.
Do not invent incidents or metrics.
Mark missing evidence [TO CONFIRM].
Do not make compensation decisions.`,
    defaults: {
      ROLE: "engineer",
      PERIOD: "H2 2026",
      EVIDENCE:
        "shipped AI prompt tools; improved SEO prerender coverage; mentored one junior on accessibility",
      GOALS: "reduce tool workspace bugs; publish 2 deep guides",
      TONE: "direct and respectful",
    },
    howTo: [
      "Paste evidence notes collected over the period.",
      "Open the prompt in your assistant.",
      "Remove anything you cannot defend in a 1:1.",
      "Deliver the review yourself — do not auto-send.",
    ],
    faqs: sharedFaqs("performance review prompt"),
    benefits: [
      "Evidence-only drafting",
      "Balanced strengths and growth",
      "No compensation hallucination",
    ],
    guide: [
      "Review performance from notes, not vibes",
      "Performance writing should cite evidence. This prompt forbids invented incidents and compensation decisions.",
      "Collect notes across the period before prompting. Open the prompt in your assistant, then edit for fairness and specificity.",
      "Follow HR policy for storage and sharing of reviews.",
    ],
  },
  {
    slug: "ai-policy-draft-prompt",
    shortName: "AI Policy Draft Prompt",
    tagline:
      "Draft internal policy text with scope, roles, and confirmation gaps.",
    description:
      "Free AI policy draft prompt. Ground the draft in supplied rules, then open structured policy text in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai policy draft prompt, chatgpt policy writing, internal policy template prompt",
    related: [
      "ai-sop-draft-prompt",
      "ai-risk-assessment-prompt",
      "ai-data-anonymize-prompt",
      "ai-content-check-prompt",
    ],
    template: `Draft a policy using only these rules and facts.

Policy name: [NAME]
Audience: [AUDIENCE]
Rules / facts: [RULES]
Owner: [OWNER]

Include: purpose, scope, definitions, requirements, exceptions, enforcement placeholder, review cycle.
Mark missing legal details [TO CONFIRM].
Do not invent laws or penalties.`,
    defaults: {
      NAME: "Acceptable use of public AI assistants",
      AUDIENCE: "all staff",
      RULES:
        "no secrets in public models; anonymize student data; managers approve exceptions; review annually",
      OWNER: "Technology / [TO CONFIRM]",
    },
    howTo: [
      "Paste approved rules only.",
      "Open the prompt in your assistant.",
      "Send draft to legal/compliance owners.",
      "Publish only after sign-off.",
    ],
    faqs: sharedFaqs("policy prompt"),
    benefits: [
      "Standard policy sections",
      "No invented penalties",
      "Owner and review cycle fields",
    ],
    guide: [
      "Draft policies that wait for legal confirmation",
      "Policy text is high risk for invented legal claims. This prompt marks gaps and forbids invented penalties.",
      "Use only approved rules. Open the prompt in your assistant, then route through the real policy owner.",
      "AI output is not an enacted policy until signed.",
    ],
  },
  {
    slug: "ai-risk-assessment-prompt",
    shortName: "AI Risk Assessment Prompt",
    tagline:
      "List risks, likelihood, impact, and mitigations for a change or project.",
    description:
      "Free AI risk assessment prompt. Describe the change, then open a risk register draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai risk assessment prompt, chatgpt risk register, project risk prompt",
    related: [
      "ai-policy-draft-prompt",
      "ai-sop-draft-prompt",
      "ai-swot-prompt",
      "ai-code-review-prompt",
    ],
    template: `Create a risk assessment.

Change / project: [PROJECT]
Context: [CONTEXT]
Known constraints: [CONSTRAINTS]

Return a table: Risk | Likelihood | Impact | Mitigation | Owner [TO CONFIRM]
Add residual risk notes.
Do not invent regulatory findings.
Separate speculative risks clearly.`,
    defaults: {
      PROJECT: "launch 50+ AI prompt pages that deep-link to external assistants",
      CONTEXT: "public tools site with local-first privacy positioning",
      CONSTRAINTS:
        "prompts may include user-filled text in assistant URLs; need clear privacy copy",
    },
    howTo: [
      "Describe the project and constraints.",
      "Open the prompt in your assistant.",
      "Assign real owners to each risk.",
      "Track mitigations to completion.",
    ],
    faqs: sharedFaqs("risk assessment prompt"),
    benefits: [
      "Register-style table",
      "Mitigations included",
      "Speculative risks labeled",
    ],
    guide: [
      "Assess risk before shipping sensitive workflows",
      "Risk registers need likelihood, impact, and mitigation — not scary adjectives. This prompt returns a table with owner placeholders.",
      "Describe the real change. Open the prompt in your assistant, then assign owners who can actually mitigate.",
      "Revisit risks after launch metrics arrive.",
    ],
  },
  {
    slug: "ai-mermaid-diagram-prompt",
    shortName: "AI Mermaid Diagram Prompt",
    tagline:
      "Generate Mermaid diagrams from a process description you control.",
    description:
      "Free AI Mermaid diagram prompt. Describe a flow, then open Mermaid code in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai mermaid prompt, chatgpt flowchart, sequence diagram prompt",
    related: [
      "ai-sop-draft-prompt",
      "ai-user-story-prompt",
      "markdown-preview",
      "ai-presentation-prompt",
    ],
    template: `Create a Mermaid diagram.

Diagram type: [TYPE]
Process: [PROCESS]
Actors: [ACTORS]
Constraints: [CONSTRAINTS]

Return:
1) Mermaid code fence
2) short legend
3) assumptions marked [TO CONFIRM]

Keep node labels short.
Do not invent extra systems not listed in actors/process.`,
    defaults: {
      TYPE: "sequenceDiagram",
      PROCESS:
        "user edits placeholders on tools site → clicks Open ChatGPT → ChatGPT receives prompt → user reviews answer",
      ACTORS: "User, ToolsSite, ChatGPT",
      CONSTRAINTS: "ToolsSite does not host the model; prompt may travel via URL query",
    },
    howTo: [
      "Choose diagram type and list actors.",
      "Describe the process in plain language.",
      "Open the prompt in your assistant.",
      "Paste Mermaid into your docs renderer.",
    ],
    faqs: sharedFaqs("Mermaid prompt"),
    benefits: [
      "Copy-paste Mermaid output",
      "Legend + assumptions",
      "No invented systems",
    ],
    guide: [
      "Diagram the process you actually run",
      "Diagram prompts invent systems when actors are vague. This template locks actors and process text.",
      "Keep labels short. Open the prompt in your assistant, then render Mermaid in your documentation tool.",
      "Update diagrams when the workflow changes — stale diagrams mislead more than no diagram.",
    ],
  },
  {
    slug: "ai-video-script-prompt",
    shortName: "AI Video Script Prompt",
    tagline:
      "Write a timed video script with visuals and on-screen text cues.",
    description:
      "Free AI video script prompt. Set length and hook, then open a shoot-ready script in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai video script prompt, youtube script chatgpt, short form video prompt",
    related: [
      "ai-presentation-prompt",
      "ai-image-generation-prompt",
      "ai-social-captions-prompt",
      "ai-podcast-notes-prompt",
    ],
    template: `Write a video script.

Format: [FORMAT]
Length: [LENGTH]
Audience: [AUDIENCE]
Hook goal: [HOOK]
Key points: [POINTS]
CTA: [CTA]
Tone: [TONE]

Return timed sections with spoken lines, visual directions, and on-screen text.
Do not invent testimonials or metrics.`,
    defaults: {
      FORMAT: "YouTube (talking head + screen demo)",
      LENGTH: "3 minutes",
      AUDIENCE: "builders new to prompt libraries",
      HOOK: "stop rewriting the same prompt every week",
      POINTS:
        "editable placeholders; open in ChatGPT/Claude/Grok; SEO pages for each prompt",
      CTA: "open tools.ibrahimwali.com AI prompts",
      TONE: "practical demo energy",
    },
    howTo: [
      "Set format, length, and key points.",
      "Open the prompt in your assistant.",
      "Read the script aloud against a timer.",
      "Film with real product UI.",
    ],
    faqs: sharedFaqs("video script prompt"),
    benefits: [
      "Timed spoken + visual directions",
      "On-screen text cues",
      "No fake social proof",
    ],
    guide: [
      "Script videos you can film in one sitting",
      "Video scripts need timing and visuals, not just prose. This prompt returns timed sections with on-screen text.",
      "Keep key points to three. Open the prompt in your assistant, then trim until the read fits the length.",
      "Show the real product. Do not promise features that are not shipped.",
    ],
  },
  {
    slug: "ai-podcast-notes-prompt",
    shortName: "AI Podcast Show Notes Prompt",
    tagline:
      "Turn episode notes into titles, show notes, and timestamps.",
    description:
      "Free AI podcast show notes prompt. Paste outline or transcript excerpts, then open show notes in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai podcast show notes prompt, chatgpt podcast summary, episode notes prompt",
    related: [
      "ai-summarize-prompt",
      "ai-social-captions-prompt",
      "ai-newsletter-prompt",
      "ai-seo-meta-prompt",
    ],
    template: `Create podcast show notes.

Episode topic: [TOPIC]
Guests / hosts: [PEOPLE]
Outline or excerpts:
[NOTES]
Chapters needed: [CHAPTERS]
CTA: [CTA]

Return: title options, description, bullet show notes, chapter timestamps (estimate if exact times unknown and mark [EST]), social clips ideas.
Do not invent quotes.`,
    defaults: {
      TOPIC: "building a local-first AI prompt library",
      PEOPLE: "Muhammad Ibrahim",
      NOTES:
        "why placeholders matter; open-in-assistant UX; SEO for prompt pages; privacy tradeoffs of query strings",
      CHAPTERS: "5",
      CTA: "try the prompts at tools.ibrahimwali.com",
    },
    howTo: [
      "Paste outline or transcript excerpts.",
      "Open the prompt in your assistant.",
      "Replace estimated timestamps with real ones.",
      "Publish notes with your episode.",
    ],
    faqs: sharedFaqs("podcast notes prompt"),
    benefits: [
      "Titles + notes + chapters",
      "Social clip ideas",
      "No invented quotes",
    ],
    guide: [
      "Publish show notes that match the episode",
      "Show notes should not invent quotes or precise timestamps. This prompt marks estimates clearly.",
      "Paste real outline points. Open the prompt in your assistant, then align chapters to the exported timeline.",
      "Reuse title options carefully for SEO without keyword stuffing.",
    ],
  },
  {
    slug: "ai-quiz-generator-prompt",
    shortName: "AI Quiz Generator Prompt",
    tagline:
      "Create quizzes with answer keys and misconception distractors.",
    description:
      "Free AI quiz generator prompt. Set topic and level, then open MCQs in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai quiz generator prompt, chatgpt mcq, assessment questions prompt",
    related: [
      "ai-lesson-plan-prompt",
      "ai-learning-outcomes-prompt",
      "ai-study-notes-prompt",
      "ai-rubric-feedback-prompt",
    ],
    template: `Create a quiz.

Topic: [TOPIC]
Level: [LEVEL]
Question count: [COUNT]
Format: [FORMAT]
Learning outcome: [OUTCOME]

For each item provide: question, options (if MCQ), correct answer, brief rationale, common misconception distractor note.
Do not use copyrighted exam banks.
Keep language accessible.`,
    defaults: {
      TOPIC: "Python for-loops",
      LEVEL: "beginner",
      COUNT: "5",
      FORMAT: "multiple choice",
      OUTCOME: "trace a simple for-loop and predict output",
    },
    howTo: [
      "Set topic, level, and count.",
      "Open the prompt in your assistant.",
      "Verify every correct answer yourself.",
      "Use as formative practice, not a secret bank.",
    ],
    faqs: sharedFaqs("quiz prompt"),
    benefits: [
      "Answer key + rationales",
      "Misconception-aware distractors",
      "Outcome-aligned items",
    ],
    guide: [
      "Generate quizzes tied to outcomes",
      "Quiz quality depends on outcome alignment and rationales. This prompt asks for both plus misconception notes.",
      "Keep the topic narrow. Open the prompt in your assistant, then manually verify answers before student use.",
      "Do not scrape or reproduce copyrighted exam content.",
    ],
  },
  {
    slug: "ai-study-notes-prompt",
    shortName: "AI Study Notes Prompt",
    tagline:
      "Turn source material into structured study notes and self-check questions.",
    description:
      "Free AI study notes prompt. Paste source content, then open structured notes in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai study notes prompt, chatgpt lecture notes, revision notes prompt",
    related: [
      "ai-summarize-prompt",
      "ai-quiz-generator-prompt",
      "ai-lesson-plan-prompt",
      "markdown-preview",
    ],
    template: `Create study notes from the source.

Learner level: [LEVEL]
Goal: [GOAL]
Source:
[SOURCE]

Return: key concepts, definitions, examples, pitfalls, and 5 self-check questions.
Stay faithful to the source.
Mark additions that are inferences [INFERENCE].`,
    defaults: {
      LEVEL: "first-year undergraduate",
      GOAL: "revise for a lab quiz on loops",
      SOURCE: "Paste lecture notes or a textbook excerpt you are allowed to use.",
    },
    howTo: [
      "Paste authorized study material.",
      "Set learner level and goal.",
      "Open the prompt in your assistant.",
      "Answer the self-check questions without peeking.",
    ],
    faqs: sharedFaqs("study notes prompt"),
    benefits: [
      "Concepts + pitfalls + self-checks",
      "Inference markers",
      "Faithful to source",
    ],
    guide: [
      "Study notes that stay faithful to the source",
      "Notes become dangerous when models add untaught material silently. This prompt marks inferences explicitly.",
      "Paste only material you may use. Open the prompt in your assistant, then compare notes to the original before exams.",
      "Self-check questions work best when you answer them after a break.",
    ],
  },
  {
    slug: "ai-midjourney-style-prompt",
    shortName: "AI Art Style Prompt",
    tagline:
      "Craft stylized art prompts with medium, lens, and negative constraints.",
    description:
      "Free AI art style prompt builder for Midjourney-like briefs. Edit style fields, then open in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "midjourney prompt builder, ai art prompt, stable diffusion prompt template",
    related: [
      "ai-image-generation-prompt",
      "ai-brand-voice-prompt",
      "ai-video-script-prompt",
      "image-resizer",
    ],
    template: `Stylized image prompt.

Subject: [SUBJECT]
Medium: [MEDIUM]
Artists / movements for inspiration (public domain or generic): [INSPIRATION]
Lens / framing: [LENS]
Palette: [PALETTE]
Detail level: [DETAIL]
Aspect: [ASPECT]
Negatives: [NEGATIVES]

Return one dense prompt paragraph and a shorter variant.
Do not claim affiliation with living artists' estates.
Avoid trademarked character likenesses unless licensed: [LICENSE NOTE].`,
    defaults: {
      SUBJECT: "a quiet library aisle with morning dust in light beams",
      MEDIUM: "cinematic still photograph",
      INSPIRATION: "documentary photography, restrained color grading",
      LENS: "35mm, shallow depth of field",
      PALETTE: "warm parchment, deep oak, soft cyan window light",
      DETAIL: "high detail textures, natural imperfections",
      ASPECT: "3:2",
      NEGATIVES: "no logos, no readable book titles, no plastic skin, no neon fog",
      "LICENSE NOTE": "no licensed characters requested",
    },
    howTo: [
      "Fill subject, medium, and negatives.",
      "Keep inspiration generic unless you have rights.",
      "Open the prompt in your assistant or image tool.",
      "Export and resize for the final placement.",
    ],
    faqs: sharedFaqs("art style prompt"),
    benefits: [
      "Dense + short variants",
      "Negative constraints included",
      "License caution built in",
    ],
    guide: [
      "Style prompts without trademark trouble",
      "Art prompts often overfit to living artists or trademarked characters. This builder prefers generic movements and explicit license notes.",
      "Describe medium and lens concretely. Open the prompt in your assistant or image model, then check legal constraints for commercial use.",
      "Pair with the general image generation prompt when you need photoreal editorial constraints.",
    ],
  },
  {
    slug: "ai-fact-check-prompt",
    shortName: "AI Fact Check Prompt",
    tagline:
      "Interrogate claims, demand sources, and separate facts from guesses.",
    description:
      "Free AI fact-check prompt. Paste claims, then open a source-seeking review in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai fact check prompt, chatgpt verify claims, source checking prompt",
    related: [
      "ai-content-check-prompt",
      "ai-research-brief-prompt",
      "ai-competitive-analysis-prompt",
      "ai-summarize-prompt",
    ],
    template: `Fact-check these claims.

Claims:
[CLAIMS]
Context: [CONTEXT]

For each claim return: verdict (supported / unsupported / uncertain), what evidence would settle it, and likely failure modes.
Do not invent sources.
If browsing is available in the assistant, prefer primary sources and quote sparingly.
Mark anything you cannot verify as uncertain.`,
    defaults: {
      CLAIMS:
        "1) Local browser tools never send uploads to a server.\n2) All search engines show 60-character titles.",
      CONTEXT: "marketing copy for a tools website",
    },
    howTo: [
      "Paste discrete claims.",
      "Add context for how they will be used.",
      "Open in an assistant with browsing if possible.",
      "Replace uncertain claims before publishing.",
    ],
    faqs: sharedFaqs("fact-check prompt"),
    benefits: [
      "Claim-by-claim verdicts",
      "No invented sources",
      "Uncertainty preserved",
    ],
    guide: [
      "Fact-check before the claim ships",
      "Fact-checking prompts must forbid invented citations. This template asks for verdicts and what evidence would settle each claim.",
      "Split marketing copy into discrete claims. Open the prompt in a browsing-capable assistant when possible, then verify primary sources yourself.",
      "When uncertain, rewrite the public claim to match what you can prove.",
    ],
  },
  {
    slug: "ai-accessibility-rewrite-prompt",
    shortName: "AI Accessibility Rewrite Prompt",
    tagline:
      "Rewrite UI copy and docs for clarity, plain language, and inclusion.",
    description:
      "Free AI accessibility rewrite prompt. Improve clarity and inclusion, then open the rewrite in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai accessibility rewrite prompt, plain language chatgpt, inclusive copy prompt",
    related: [
      "ai-rewrite-prompt",
      "ai-content-check-prompt",
      "contrast-checker",
      "ai-job-description-prompt",
    ],
    template: `Rewrite for accessibility and plain language.

Audience: [AUDIENCE]
Reading level target: [LEVEL]
Source:
[SOURCE]

Goals: shorter sentences, concrete verbs, explain jargon once, inclusive language, preserve meaning.
Return rewritten text plus a list of changes.
Do not remove required legal meaning; mark conflicts [TO CONFIRM].`,
    defaults: {
      AUDIENCE: "first-time users of browser tools",
      LEVEL: "plain language, approx. grade 8-10",
      SOURCE:
        "Utilize the workspace to effectuate image optimization prior to deployment across downstream CMS environments.",
    },
    howTo: [
      "Paste the source copy.",
      "Set audience and reading level.",
      "Open the prompt in your assistant.",
      "Confirm legal meaning still holds.",
    ],
    faqs: sharedFaqs("accessibility rewrite prompt"),
    benefits: [
      "Plain-language rewrite + change log",
      "Jargon explained once",
      "Legal conflicts flagged",
    ],
    guide: [
      "Rewrite for people, then verify meaning",
      "Accessibility writing is more than shorter words — it is concrete verbs and preserved meaning. This prompt returns a change list.",
      "Paste one section at a time. Open the prompt in your assistant, then check contrast and labels in the real UI.",
      "Use the contrast checker on this site for color pairs after copy is settled.",
    ],
  },
  {
    slug: "ai-contract-plain-english-prompt",
    shortName: "AI Contract Plain-English Prompt",
    tagline:
      "Explain contract clauses in plain English without giving legal advice.",
    description:
      "Free AI contract plain-English prompt. Paste a clause, then open an explanation in ChatGPT, Claude, Grok, or Perplexity — not a substitute for a lawyer.",
    keywords:
      "ai contract explainer prompt, plain english legal clause chatgpt, contract summary prompt",
    related: [
      "ai-policy-draft-prompt",
      "ai-summarize-prompt",
      "ai-risk-assessment-prompt",
      "ai-content-check-prompt",
    ],
    template: `Explain this clause in plain English.

Reader: [READER]
Jurisdiction note: [JURISDICTION]
Clause:
[CLAUSE]

Return: plain summary, key obligations, key risks, questions to ask a qualified lawyer.
Include this disclaimer: This is not legal advice.
Do not invent case law.`,
    defaults: {
      READER: "a founder without a legal background",
      JURISDICTION: "[TO CONFIRM]",
      CLAUSE:
        "Paste a single clause. Remove counterparty personal data if not needed.",
    },
    howTo: [
      "Paste one clause at a time.",
      "Open the prompt in your assistant.",
      "Use the question list with your lawyer.",
      "Do not rely on AI as legal counsel.",
    ],
    faqs: [
      ...sharedFaqs("contract prompt"),
      faq(
        "Is this legal advice?",
        "No. It is a plain-language reading aid. Have a qualified lawyer review contracts for your jurisdiction.",
      ),
    ],
    benefits: [
      "Clause-level plain summary",
      "Lawyer question list",
      "Explicit non-advice disclaimer",
    ],
    guide: [
      "Read clauses plainly, then call a lawyer",
      "Contract explainers must not pretend to be counsel. This prompt forces a disclaimer and a lawyer question list.",
      "Paste one clause. Open the prompt in your assistant, then verify interpretation with a professional before signing.",
      "Do not upload highly confidential agreements to public models if policy forbids it.",
    ],
  },
  {
    slug: "ai-okr-prompt",
    shortName: "AI OKR Prompt",
    tagline:
      "Draft OKRs with measurable key results and anti-vanity checks.",
    description:
      "Free AI OKR prompt. Define objective and constraints, then open measurable OKRs in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai okr prompt, chatgpt okrs, objectives key results prompt",
    related: [
      "ai-performance-review-prompt",
      "ai-swot-prompt",
      "ai-user-story-prompt",
      "ai-sprint-retro-prompt",
    ],
    template: `Draft OKRs.

Team: [TEAM]
Timebox: [TIMEBOX]
Objective draft: [OBJECTIVE]
Constraints: [CONSTRAINTS]
Inputs / baseline facts: [BASELINE]

Return 1 objective and 3-5 key results.
Key results must be measurable.
Flag vanity metrics and replace them.
Mark missing baselines [TO CONFIRM].`,
    defaults: {
      TEAM: "Ibrahim Tools",
      TIMEBOX: "Q1",
      OBJECTIVE: "make AI prompts a discoverable, trusted part of the toolkit",
      CONSTRAINTS: "no paid acquisition; SEO and product quality first",
      BASELINE: "new AI prompt category launching; existing utility tools indexed",
    },
    howTo: [
      "Write a qualitative objective.",
      "Add baselines you actually have.",
      "Open the prompt in your assistant.",
      "Confirm metrics instrumentation before committing.",
    ],
    faqs: sharedFaqs("OKR prompt"),
    benefits: [
      "Measurable key results",
      "Vanity metric filtering",
      "Baseline confirmation markers",
    ],
    guide: [
      "Write OKRs you can instrument",
      "OKRs fail when key results are vague or vanity-driven. This prompt asks for measurable KRs and baseline confirmation.",
      "Keep one objective focused. Open the prompt in your assistant, then ensure analytics can capture each KR.",
      "Review mid-timebox; drop KRs that cannot be measured honestly.",
    ],
  },
  {
    slug: "ai-sprint-retro-prompt",
    shortName: "AI Sprint Retro Prompt",
    tagline:
      "Facilitate a retrospective with prompts for wins, risks, and experiments.",
    description:
      "Free AI sprint retrospective prompt. Paste sprint notes, then open a structured retro in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai retrospective prompt, sprint retro chatgpt, agile retro template prompt",
    related: [
      "ai-okr-prompt",
      "ai-meeting-minutes-prompt",
      "ai-action-items-prompt",
      "ai-user-story-prompt",
    ],
    template: `Facilitate a sprint retrospective.

Sprint goal: [GOAL]
What happened (notes): [NOTES]
Team mood signals: [MOOD]

Return:
- went well
- didn't go well
- puzzles
- 3 experiments for next sprint (owner [TO CONFIRM], success signal)
Do not assign blame to individuals.
Do not invent metrics.`,
    defaults: {
      GOAL: "ship AI prompt tools with SEO pages",
      NOTES:
        "catalog drafted; open-in-assistant UX built; need more QA on long prompt URLs",
      MOOD: "energized but worried about scope creep",
    },
    howTo: [
      "Paste sprint notes honestly.",
      "Open the prompt in your assistant.",
      "Agree owners for experiments.",
      "Carry actions into the next sprint board.",
    ],
    faqs: sharedFaqs("retrospective prompt"),
    benefits: [
      "Blame-aware facilitation",
      "Experiments with success signals",
      "No invented metrics",
    ],
    guide: [
      "Run retros that produce experiments",
      "Retrospectives should end with experiments and success signals, not only venting. This prompt structures that outcome.",
      "Paste collective notes. Open the prompt in your assistant during the meeting, then assign owners live.",
      "Keep personal HR issues out of public AI tools.",
    ],
  },
  {
    slug: "ai-onboarding-checklist-prompt",
    shortName: "AI Onboarding Checklist Prompt",
    tagline:
      "Build role onboarding checklists with owners and timeboxes.",
    description:
      "Free AI onboarding checklist prompt. Define the role, then open a 30-60-90 style plan in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai onboarding checklist prompt, 30 60 90 plan chatgpt, new hire checklist prompt",
    related: [
      "ai-job-description-prompt",
      "ai-sop-draft-prompt",
      "ai-email-draft-prompt",
      "ai-okr-prompt",
    ],
    template: `Create an onboarding checklist.

Role: [ROLE]
Start date context: [CONTEXT]
Systems access needed: [SYSTEMS]
First-month outcomes: [OUTCOMES]
Buddy / owner: [BUDDY]

Return Day 1, Week 1, Day 30, Day 60, Day 90 checklists with owners.
Mark unknown access steps [TO CONFIRM].
Do not invent HR benefits.`,
    defaults: {
      ROLE: "frontend engineer",
      CONTEXT: "joining the tools site team remotely",
      SYSTEMS: "GitHub, analytics consent docs, design tokens, SEO prerender scripts",
      OUTCOMES: "ship one tool improvement; fix two a11y issues; learn release checklist",
      BUDDY: "[TO CONFIRM]",
    },
    howTo: [
      "Define role outcomes and systems.",
      "Open the prompt in your assistant.",
      "Assign a real buddy/owner.",
      "Track checklist completion in your HR/ops tool.",
    ],
    faqs: sharedFaqs("onboarding prompt"),
    benefits: [
      "30-60-90 structure",
      "Owner fields included",
      "No invented benefits",
    ],
    guide: [
      "Onboard with outcomes, not only account access",
      "Onboarding checklists should include early outcomes and owners. This prompt builds Day 1 through Day 90 lists with confirmation markers.",
      "List real systems. Open the prompt in your assistant, then have IT confirm access steps.",
      "Pair the checklist with a human buddy conversation in week one.",
    ],
  },
  {
    slug: "ai-offer-email-prompt",
    shortName: "AI Offer Email Prompt",
    tagline:
      "Draft offer or opportunity emails with facts locked and next steps clear.",
    description:
      "Free AI offer email prompt for hiring or partnerships. Lock compensation facts, then open a draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai offer email prompt, job offer email chatgpt, partnership outreach prompt",
    related: [
      "ai-email-draft-prompt",
      "ai-job-description-prompt",
      "ai-cover-letter-prompt",
      "ai-rewrite-prompt",
    ],
    template: `Draft an offer / opportunity email.

Type: [TYPE]
Recipient role: [RECIPIENT]
Facts that may be stated: [FACTS]
Next step: [NEXT STEP]
Deadline: [DEADLINE]
Tone: [TONE]

Do not invent compensation, equity, or legal terms beyond the facts.
Mark gaps [TO CONFIRM].
Do not send.`,
    defaults: {
      TYPE: "partnership outreach",
      RECIPIENT: "university workshop organizer",
      FACTS:
        "we can share a free AI prompt workshop track; tools are browser-based; no student data required",
      "NEXT STEP": "15-minute call to scope audience and date",
      DEADLINE: "[TO CONFIRM]",
      TONE: "courteous and specific",
    },
    howTo: [
      "Lock every compensation or commitment fact.",
      "Set the next step and deadline.",
      "Open the prompt in your assistant.",
      "Send from your mailbox after approvals.",
    ],
    faqs: sharedFaqs("offer email prompt"),
    benefits: [
      "Commitment-safe drafting",
      "Clear next step",
      "Works for hiring or partnerships",
    ],
    guide: [
      "Send offers only after facts are approved",
      "Offer emails are legally sensitive. This prompt forbids inventing compensation or terms and keeps gaps visible.",
      "Get facts approved first. Open the prompt in your assistant, then send from an authorized mailbox.",
      "Store the final email in your HR/ATS or CRM, not in a public chat history if policy requires private handling.",
    ],
  },
  {
    slug: "ai-budget-variance-prompt",
    shortName: "AI Budget Variance Prompt",
    tagline:
      "Explain budget vs actual variances with drivers marked for confirmation.",
    description:
      "Free AI budget variance prompt. Paste budget and actuals, then open a finance-ready variance brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai budget variance prompt, budget vs actual chatgpt, finance variance analysis prompt",
    related: [
      "ai-cash-flow-summary-prompt",
      "ai-spreadsheet-formula-prompt",
      "ai-chart-analysis-prompt",
      "ai-financial-assumptions-prompt",
    ],
    template: `Analyze budget vs actual.

Period: [PERIOD]
Currency: [CURRENCY]
Budget / actual table:
[TABLE]
Known context: [CONTEXT]

Return:
1) variance table (budget, actual, variance $, variance %)
2) top 5 drivers ranked by absolute variance
3) questions for owners
4) items marked [TO CONFIRM] where cause is unknown

Rules:
- Do not invent transactions or causes
- Separate observation from speculation
- Flag divide-by-zero or missing rows
This is analysis assistance, not audited financial advice.`,
    defaults: {
      PERIOD: "Q4 2026",
      CURRENCY: "USD",
      TABLE:
        "Line,Budget,Actual\nPayroll,120000,128500\nSoftware,18000,16500\nTravel,8000,11200\nMarketing,25000,22100",
      CONTEXT: "hiring freeze not yet applied to contractors; conference travel approved mid-quarter",
    },
    howTo: [
      "Paste budget and actual lines for one period.",
      "Add only known context — do not guess causes.",
      "Open the prompt in your assistant.",
      "Assign owners to every [TO CONFIRM] item.",
    ],
    faqs: [
      ...sharedFaqs("budget variance prompt"),
      faq(
        "Is this accounting advice?",
        "No. It helps structure variance questions. Use your ledger and finance team for official reporting.",
      ),
    ],
    benefits: [
      "Variance table with % and $",
      "No invented causes",
      "Owner questions included",
    ],
    guide: [
      "Read variances before you invent stories",
      "Budget variance work fails when models invent reasons. This prompt ranks absolute variances and forces [TO CONFIRM] for unknown drivers.",
      "Paste clean line items. Open the prompt in your assistant, then verify totals against your spreadsheet.",
      "Keep confidential payroll detail out of public models when policy requires it.",
    ],
  },
  {
    slug: "ai-invoice-reminder-prompt",
    shortName: "AI Invoice Reminder Prompt",
    tagline:
      "Draft polite invoice reminders with locked amounts, dates, and next steps.",
    description:
      "Free AI invoice reminder prompt. Lock invoice facts, then open a payment follow-up draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai invoice reminder prompt, payment follow up email chatgpt, accounts receivable prompt",
    related: [
      "ai-email-draft-prompt",
      "ai-sales-outreach-prompt",
      "ai-customer-support-prompt",
      "ai-budget-variance-prompt",
    ],
    template: `Draft an invoice payment reminder.

Reminder stage: [STAGE]
Invoice number: [INVOICE NUMBER]
Amount due: [AMOUNT]
Due date: [DUE DATE]
Client role: [RECIPIENT ROLE]
Payment methods allowed: [PAYMENT METHODS]
Tone: [TONE]

Return subject lines (3) and one email body.
Do not invent late fees, discounts, or threats.
Mark missing facts [TO CONFIRM].
Do not send.`,
    defaults: {
      STAGE: "second reminder (7 days overdue)",
      "INVOICE NUMBER": "INV-1042",
      AMOUNT: "USD 2,400",
      "DUE DATE": "1 December 2026",
      "RECIPIENT ROLE": "accounts payable contact",
      "PAYMENT METHODS": "bank transfer to the account on the invoice PDF",
      TONE: "firm and courteous",
    },
    howTo: [
      "Enter invoice number, amount, and due date exactly.",
      "Choose reminder stage and tone.",
      "Open the prompt in your assistant.",
      "Send from your billing mailbox after review.",
    ],
    faqs: sharedFaqs("invoice reminder prompt"),
    benefits: [
      "Fact-locked amounts and dates",
      "No invented late fees",
      "Stage-aware wording",
    ],
    guide: [
      "Chase invoices without inventing penalties",
      "AR reminders go wrong when models invent fees. This prompt locks invoice facts and forbids unstated penalties.",
      "Copy amounts from your accounting system. Open the prompt in your assistant, then send from an authorized mailbox.",
      "Follow your collections policy for stage timing.",
    ],
  },
  {
    slug: "ai-expense-report-prompt",
    shortName: "AI Expense Report Prompt",
    tagline:
      "Turn messy expense notes into categorized lines with policy flags.",
    description:
      "Free AI expense report prompt. Paste receipts notes, then open a categorized expense draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai expense report prompt, categorize expenses chatgpt, expense policy check prompt",
    related: [
      "ai-csv-generation-prompt",
      "ai-budget-variance-prompt",
      "ai-spreadsheet-formula-prompt",
      "ai-policy-draft-prompt",
    ],
    template: `Turn these expense notes into a report draft.

Policy rules: [POLICY]
Currency: [CURRENCY]
Notes:
[NOTES]

Return a table: Date | Merchant | Category | Amount | Billable? | Policy flag
Flag items that may violate policy as [POLICY CHECK].
Do not invent receipts or amounts.
Ask for missing dates or amounts instead of guessing.`,
    defaults: {
      POLICY:
        "meals max $40/person; rides under $60; alcohol not reimbursable; receipts required over $25",
      CURRENCY: "USD",
      NOTES:
        "Dec 2 Uber airport $28; Dec 2 client lunch Cafe Nova $54 for two; Dec 3 software sticker pack $12; Dec 3 hotel wifi $18",
    },
    howTo: [
      "Paste your policy limits and raw expense notes.",
      "Open the prompt in your assistant.",
      "Resolve every [POLICY CHECK] before submitting.",
      "Attach real receipts in your expense tool.",
    ],
    faqs: sharedFaqs("expense report prompt"),
    benefits: [
      "Category table ready for export",
      "Policy flags instead of silent approval",
      "No invented amounts",
    ],
    guide: [
      "Categorize expenses without inventing receipts",
      "Expense drafts should flag policy risk, not hide it. This prompt builds a table and marks [POLICY CHECK] items.",
      "Paste real notes and policy caps. Open the prompt in your assistant, then submit only after receipt checks.",
      "Do not paste card full numbers into public assistants.",
    ],
  },
  {
    slug: "ai-cash-flow-summary-prompt",
    shortName: "AI Cash Flow Summary Prompt",
    tagline:
      "Summarize inflows and outflows with runway questions, not invented forecasts.",
    description:
      "Free AI cash flow summary prompt. Supply inflow/outflow facts, then open a founder-friendly summary in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai cash flow prompt, cashflow summary chatgpt, runway analysis prompt",
    related: [
      "ai-budget-variance-prompt",
      "ai-financial-assumptions-prompt",
      "ai-pitch-deck-prompt",
      "ai-chart-analysis-prompt",
    ],
    template: `Summarize cash flow from these facts only.

Period: [PERIOD]
Opening cash: [OPENING CASH]
Inflows:
[INFLOWS]
Outflows:
[OUTFLOWS]
Known commitments next period: [COMMITMENTS]

Return:
- net change
- category breakdown
- risks / concentration
- questions before forecasting runway
Do not invent future revenue.
Mark missing inputs [TO CONFIRM].
Not financial, tax, or investment advice.`,
    defaults: {
      PERIOD: "November 2026",
      "OPENING CASH": "USD 84,000",
      INFLOWS: "product subscriptions 22,000; one workshop 3,500",
      OUTFLOWS: "payroll 18,000; tools 2,100; contractors 4,400; tax installment [TO CONFIRM]",
      COMMITMENTS: "annual domain/infra renewals ~1,200 in December",
    },
    howTo: [
      "Enter opening cash and categorized flows.",
      "List only known next-period commitments.",
      "Open the prompt in your assistant.",
      "Build forecasts only after filling [TO CONFIRM] gaps.",
    ],
    faqs: [
      ...sharedFaqs("cash flow prompt"),
      faq(
        "Will this calculate exact runway?",
        "Only if you supply complete, verified numbers. It refuses to invent future revenue.",
      ),
    ],
    benefits: [
      "Net change + concentration risks",
      "No invented forecasts",
      "Runway questions before guesses",
    ],
    guide: [
      "Summarize cash from books, not vibes",
      "Cash summaries become dangerous when models invent inflows. This prompt stays inside supplied facts and blocks invented revenue.",
      "Pull numbers from your ledger. Open the prompt in your assistant, then discuss runway with a finance advisor if needed.",
      "Treat output as a working brief, not audited statements.",
    ],
  },
  {
    slug: "ai-pricing-analysis-prompt",
    shortName: "AI Pricing Analysis Prompt",
    tagline:
      "Stress-test pricing options with cost floors and packaging tradeoffs.",
    description:
      "Free AI pricing analysis prompt. Share cost and packaging facts, then open a structured pricing brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai pricing analysis prompt, saas pricing chatgpt, price packaging prompt",
    related: [
      "ai-financial-assumptions-prompt",
      "ai-competitive-analysis-prompt",
      "ai-sales-proposal-prompt",
      "ai-landing-page-copy-prompt",
    ],
    template: `Help analyze pricing options.

Product: [PRODUCT]
Cost floor / COGS notes: [COST FLOOR]
Current price options: [OPTIONS]
Target customer: [AUDIENCE]
Competitor price facts (only verified): [COMPETITORS]
Constraints: [CONSTRAINTS]

Return:
1) comparison table of options
2) packaging tradeoffs
3) risks of under/over pricing
4) experiments to run
Do not invent competitor prices.
Mark unknowns [TO CONFIRM].
Not financial advice.`,
    defaults: {
      PRODUCT: "Pro plan for a browser tools suite",
      "COST FLOOR": "near-zero marginal cost per user; support time is the real cost",
      OPTIONS: "Free; Pro $12/mo; Team $49/mo",
      AUDIENCE: "indie developers and small marketing teams",
      COMPETITORS: "similar utilities often free with ads or $8–15/mo freemium [verify]",
      CONSTRAINTS: "keep a useful free tier; no dark-pattern trials",
    },
    howTo: [
      "List real cost floors and price options.",
      "Add only verified competitor prices.",
      "Open the prompt in your assistant.",
      "Test packaging with customers before shipping.",
    ],
    faqs: sharedFaqs("pricing analysis prompt"),
    benefits: [
      "Options table + experiments",
      "Blocks invented competitor prices",
      "Packaging tradeoffs explicit",
    ],
    guide: [
      "Price from costs and evidence, not imitation",
      "Pricing prompts often hallucinate competitor rates. This one requires verified competitor facts and suggests experiments instead of fake certainty.",
      "Fill cost floor honestly. Open the prompt in your assistant, then validate willingness-to-pay with real conversations.",
      "Revisit pricing after support load and conversion data arrive.",
    ],
  },
  {
    slug: "ai-financial-assumptions-prompt",
    shortName: "AI Financial Assumptions Prompt",
    tagline:
      "List and challenge model assumptions before you trust a forecast.",
    description:
      "Free AI financial assumptions prompt. Describe your model, then open an assumption audit in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai financial model assumptions prompt, forecast assumptions chatgpt, model audit prompt",
    related: [
      "ai-cash-flow-summary-prompt",
      "ai-budget-variance-prompt",
      "ai-pricing-analysis-prompt",
      "ai-risk-assessment-prompt",
    ],
    template: `Audit the assumptions in this financial model description.

Model purpose: [PURPOSE]
Horizon: [HORIZON]
Assumptions stated:
[ASSUMPTIONS]
Known historical facts: [FACTS]

Return:
- assumption register (assumption, sensitivity, evidence strength)
- top 5 fragile assumptions
- what would falsify each
- missing assumptions marked [TO CONFIRM]
Do not invent growth rates.
Not investment advice.`,
    defaults: {
      PURPOSE: "simple 12-month SaaS cash forecast for internal planning",
      HORIZON: "12 months",
      ASSUMPTIONS:
        "5% month-over-month new subs; 2% monthly churn; support cost scales linearly with users",
      FACTS: "last 3 months new subs grew 3%, 4%, 2%; churn not measured cleanly yet",
    },
    howTo: [
      "Describe model purpose and stated assumptions.",
      "Add historical facts you actually have.",
      "Open the prompt in your assistant.",
      "Replace fragile assumptions with measured inputs.",
    ],
    faqs: sharedFaqs("financial assumptions prompt"),
    benefits: [
      "Assumption register with sensitivity",
      "Falsification tests",
      "No invented growth rates",
    ],
    guide: [
      "Challenge assumptions before the forecast feels real",
      "Forecasts hide fragile assumptions. This prompt builds an assumption register and asks what would falsify each one.",
      "Write every assumption you are relying on. Open the prompt in your assistant, then update the model with measured inputs.",
      "Do not treat AI commentary as audited diligence.",
    ],
  },
  {
    slug: "ai-sales-outreach-prompt",
    shortName: "AI Sales Outreach Prompt",
    tagline:
      "Write short sales outreach with a real reason and a low-friction ask.",
    description:
      "Free AI sales outreach prompt. Lock prospect facts, then open personalized outreach in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai sales outreach prompt, cold email chatgpt, personalized sales email prompt",
    related: [
      "ai-discovery-call-prompt",
      "ai-objection-handling-prompt",
      "ai-email-draft-prompt",
      "ai-offer-email-prompt",
    ],
    template: `Draft sales outreach.

Channel: [CHANNEL]
Prospect role: [RECIPIENT ROLE]
Company context (verified): [CONTEXT]
Our offer: [OFFER]
Proof allowed: [PROOF]
Ask: [ASK]
Tone: [TONE]
Length: [LENGTH]

Return 3 variants.
Do not invent case studies, titles, or mutual connections.
Mark gaps [TO CONFIRM].
Do not send.`,
    defaults: {
      CHANNEL: "email",
      "RECIPIENT ROLE": "Head of Content",
      CONTEXT: "their blog ships frequent image-heavy posts; site feels slow on mobile",
      OFFER: "free local image compressor + AI prompt library for content teams",
      PROOF: "tools run in-browser with no upload; no signup",
      ASK: "15-minute walkthrough next week",
      TONE: "specific and human",
      LENGTH: "under 110 words",
    },
    howTo: [
      "Use only verified prospect context.",
      "Lock proof you can demonstrate live.",
      "Open the prompt in your assistant.",
      "Personalize names before sending from your CRM.",
    ],
    faqs: sharedFaqs("sales outreach prompt"),
    benefits: [
      "Three short variants",
      "No fake social proof",
      "Clear low-friction ask",
    ],
    guide: [
      "Outreach that cites a real reason to talk",
      "Cold outreach fails when context is invented. This prompt requires verified company context and forbids fake case studies.",
      "Research one true detail first. Open the prompt in your assistant, then send from your own mailbox/CRM.",
      "Respect opt-out and spam rules in your region.",
    ],
  },
  {
    slug: "ai-discovery-call-prompt",
    shortName: "AI Discovery Call Prompt",
    tagline:
      "Build a discovery-call agenda with questions mapped to qualification.",
    description:
      "Free AI discovery call prompt. Define ICP and offer, then open a call agenda in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai discovery call prompt, sales discovery questions chatgpt, qualification call agenda",
    related: [
      "ai-sales-outreach-prompt",
      "ai-sales-proposal-prompt",
      "ai-objection-handling-prompt",
      "ai-user-story-prompt",
    ],
    template: `Create a discovery call plan.

Offer: [OFFER]
Ideal customer: [AUDIENCE]
Call length: [DURATION]
Must-learn qualification points: [CRITERIA]
Disqualifiers: [MUST AVOID]

Return:
- timed agenda
- 8 discovery questions (with why each matters)
- note-taking template
- next-step options
Do not invent pricing unless provided: [PRICING].`,
    defaults: {
      OFFER: "team license for AI prompt + browser tools workspace",
      AUDIENCE: "content and growth teams at 20–200 person companies",
      DURATION: "30",
      CRITERIA: "publishing volume, current tool stack, privacy constraints, budget owner",
      "MUST AVOID": "no publishing workflow; needs on-prem LLM hosting we do not offer",
      PRICING: "[TO CONFIRM]",
    },
    howTo: [
      "Define ICP, must-learn points, and disqualifiers.",
      "Open the prompt in your assistant.",
      "Practice the questions aloud once.",
      "Capture notes in your CRM after the call.",
    ],
    faqs: sharedFaqs("discovery call prompt"),
    benefits: [
      "Timed agenda + question rationale",
      "Disqualifiers explicit",
      "Next-step options ready",
    ],
    guide: [
      "Discover before you demo",
      "Discovery calls need qualification points and disqualifiers. This prompt maps questions to what you must learn.",
      "Fill ICP carefully. Open the prompt in your assistant, then adapt live based on answers.",
      "Do not force a demo if disqualifiers appear early.",
    ],
  },
  {
    slug: "ai-sales-proposal-prompt",
    shortName: "AI Sales Proposal Prompt",
    tagline:
      "Outline a proposal with scope, pricing placeholders, and assumptions.",
    description:
      "Free AI sales proposal prompt. Lock scope facts, then open a proposal outline in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai sales proposal prompt, chatgpt proposal outline, scope of work prompt",
    related: [
      "ai-discovery-call-prompt",
      "ai-pricing-analysis-prompt",
      "ai-invoice-reminder-prompt",
      "ai-contract-plain-english-prompt",
    ],
    template: `Draft a sales proposal outline.

Client need: [PROBLEM]
Proposed solution: [SOLUTION]
Scope in: [SCOPE]
Out of scope: [OUT OF SCOPE]
Timeline: [TIMELINE]
Pricing facts allowed: [PRICING]
Assumptions: [ASSUMPTIONS]
Success metrics: [METRICS]

Return sections for an editable proposal.
Do not invent legal terms or SLAs.
Mark commercial gaps [TO CONFIRM].`,
    defaults: {
      PROBLEM: "content team spends too long compressing images and rewriting prompts",
      SOLUTION: "roll out Ibrahim Tools + AI prompt library with a 1-hour team workshop",
      SCOPE: "workshop, prompt tagging for their workflows, 30 days email support",
      "OUT OF SCOPE": "custom model hosting; agency content production",
      TIMELINE: "kickoff within 2 weeks of signature; workshop in week 1",
      PRICING: "workshop fee [TO CONFIRM]; tools remain free for individuals",
      ASSUMPTIONS: "attendees have ChatGPT/Claude access; one content lead owns rollout",
      METRICS: "time-to-publish for image posts; prompt reuse rate after 30 days",
    },
    howTo: [
      "Separate scope from out-of-scope clearly.",
      "Add only approved pricing facts.",
      "Open the prompt in your assistant.",
      "Legal/finance review before sending.",
    ],
    faqs: sharedFaqs("sales proposal prompt"),
    benefits: [
      "Scope and out-of-scope split",
      "Assumptions visible",
      "No invented SLAs",
    ],
    guide: [
      "Propose with visible assumptions",
      "Proposals drift when scope and pricing are fuzzy. This prompt forces out-of-scope, assumptions, and [TO CONFIRM] commercial gaps.",
      "Write success metrics you can measure. Open the prompt in your assistant, then route through finance/legal if needed.",
      "Never invent contractual SLAs in a public chat.",
    ],
  },
  {
    slug: "ai-objection-handling-prompt",
    shortName: "AI Objection Handling Prompt",
    tagline:
      "Prepare rebuttals that stay honest about limits and next proofs.",
    description:
      "Free AI objection handling prompt. List real objections, then open response options in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai objection handling prompt, sales objections chatgpt, handle pricing objection prompt",
    related: [
      "ai-sales-outreach-prompt",
      "ai-discovery-call-prompt",
      "ai-customer-support-prompt",
      "ai-faq-generator-prompt",
    ],
    template: `Prepare objection responses.

Offer: [OFFER]
Objections:
[OBJECTIONS]
Proof we can use: [PROOF]
Hard limits we must admit: [CONSTRAINTS]
Tone: [TONE]

For each objection return: acknowledge, clarify question, response, proof to offer, when to walk away.
Do not invent testimonials or benchmarks.`,
    defaults: {
      OFFER: "free AI prompt tools with open-in-assistant buttons",
      OBJECTIONS:
        "1) We already use ChatGPT memory.\n2) Prompt libraries get stale.\n3) Can we keep data private?",
      PROOF: "editable placeholders; tags by audience; local editing until user opens an assistant",
      CONSTRAINTS: "we do not host the model; opening an assistant sends the filled prompt to that provider",
      TONE: "honest and concise",
    },
    howTo: [
      "List real objections from calls or emails.",
      "Add only proof you can demonstrate.",
      "Open the prompt in your assistant.",
      "Practice walk-away lines so they stay natural.",
    ],
    faqs: sharedFaqs("objection handling prompt"),
    benefits: [
      "Acknowledge → clarify → respond",
      "Walk-away guidance",
      "No fake benchmarks",
    ],
    guide: [
      "Handle objections without overselling",
      "Strong objection handling admits limits. This prompt requires hard constraints and forbids invented testimonials.",
      "Collect objections from real conversations. Open the prompt in your assistant, then update proof as the product changes.",
      "If privacy is the blocker and you cannot meet it, walk away cleanly.",
    ],
  },
  {
    slug: "ai-project-status-prompt",
    shortName: "AI Project Status Prompt",
    tagline:
      "Turn scattered updates into a crisp status report with risks and asks.",
    description:
      "Free AI project status prompt. Paste updates, then open an executive status brief in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai project status report prompt, chatgpt status update, weekly status prompt",
    related: [
      "ai-action-items-prompt",
      "ai-meeting-minutes-prompt",
      "ai-risk-assessment-prompt",
      "ai-ops-runbook-prompt",
    ],
    template: `Create a project status update.

Project: [PROJECT]
Period: [PERIOD]
Audience: [AUDIENCE]
Raw updates:
[NOTES]
Goals for period: [GOALS]

Return: summary (green/yellow/red with rationale), done, in progress, blocked, risks, decisions needed, asks.
Do not invent completion percentages.
Mark unknown owners/dates [TO CONFIRM].`,
    defaults: {
      PROJECT: "AI prompts launch on tools.ibrahimwali.com",
      PERIOD: "week of 8 Dec 2026",
      AUDIENCE: "founder + eng",
      NOTES:
        "62 prompts tagged; finance/sales prompts in progress; SEO prerender passing; need QA on long URL opens",
      GOALS: "ship tagged prompts; document privacy for open-in-assistant",
    },
    howTo: [
      "Paste raw updates without polishing.",
      "State the period goals.",
      "Open the prompt in your assistant.",
      "Confirm RAG status color before sending to stakeholders.",
    ],
    faqs: sharedFaqs("project status prompt"),
    benefits: [
      "RAG status with rationale",
      "Asks and decisions separated",
      "No fake % complete",
    ],
    guide: [
      "Status reports that separate facts from hope",
      "Status updates often invent percent-complete. This prompt forbids that and forces blocked items and asks.",
      "Dump raw notes. Open the prompt in your assistant, then verify owners before circulating.",
      "Send on a fixed cadence so stakeholders trust the format.",
    ],
  },
  {
    slug: "ai-vendor-comparison-prompt",
    shortName: "AI Vendor Comparison Prompt",
    tagline:
      "Compare vendors on your criteria with source markers for every claim.",
    description:
      "Free AI vendor comparison prompt. Set criteria and quotes, then open a procurement-style table in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai vendor comparison prompt, procurement comparison chatgpt, rfp scoring prompt",
    related: [
      "ai-competitive-analysis-prompt",
      "ai-pricing-analysis-prompt",
      "ai-risk-assessment-prompt",
      "ai-ops-runbook-prompt",
    ],
    template: `Compare vendors for a buying decision.

Purchase: [PRODUCT]
Vendors: [VENDORS]
Criteria and weights: [CRITERIA]
Verified quote / feature facts: [FACTS]
Constraints: [CONSTRAINTS]

Return a scored table and recommendation caveats.
Mark any unscored claim [NEEDS SOURCE].
Do not invent pricing or security certifications.`,
    defaults: {
      PRODUCT: "team email / ESP for newsletter",
      VENDORS: "Vendor A, Vendor B, Vendor C",
      CRITERIA: "price 30%, deliverability 25%, privacy 20%, ease 15%, support 10%",
      FACTS: "Vendor A: $30/mo up to 5k subs [quote]; Vendor B: GDPR DPA available [docs]; Vendor C: price [TO CONFIRM]",
      CONSTRAINTS: "must support double opt-in; no required tracking pixels",
    },
    howTo: [
      "List vendors and weighted criteria.",
      "Paste only verified quotes/features.",
      "Open the prompt in your assistant.",
      "Source every [NEEDS SOURCE] cell before purchase.",
    ],
    faqs: sharedFaqs("vendor comparison prompt"),
    benefits: [
      "Weighted criteria table",
      "Source markers for claims",
      "No invented certifications",
    ],
    guide: [
      "Compare vendors with evidence, not brochure language",
      "Procurement comparisons fail when prices are hallucinated. This prompt requires verified facts and marks gaps.",
      "Collect quotes first. Open the prompt in your assistant, then have finance/security review the shortlist.",
      "Re-score if a vendor updates terms.",
    ],
  },
  {
    slug: "ai-ops-runbook-prompt",
    shortName: "AI Ops Runbook Prompt",
    tagline:
      "Draft an incident or ops runbook with steps, owners, and rollback.",
    description:
      "Free AI ops runbook prompt. Describe the system and failure, then open a runbook draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai runbook prompt, incident runbook chatgpt, operations playbook prompt",
    related: [
      "ai-sop-draft-prompt",
      "ai-project-status-prompt",
      "ai-bug-report-prompt",
      "ai-mermaid-diagram-prompt",
    ],
    template: `Draft an operations runbook.

System: [SYSTEM]
Scenario: [SCENARIO]
Severity levels: [SEVERITY]
Owners on-call: [OWNER]
Known steps that work: [STEPS]
Rollback: [ROLLBACK]

Return: detection signals, step-by-step response, communication template, rollback, postmortem checklist.
Mark untested steps [TO CONFIRM].
Do not invent dashboards or pager rotations.`,
    defaults: {
      SYSTEM: "tools.ibrahimwali.com static hosting + prerender pipeline",
      SCENARIO: "sitemap or tool pages 404 after deploy",
      SEVERITY: "SEV3 site section broken; SEV2 widespread 404s",
      OWNER: "site maintainer [TO CONFIRM]",
      STEPS:
        "check deploy logs; verify cleanUrls/index fallback; re-run prerender; confirm sitemap URL count",
      ROLLBACK: "redeploy previous dist artifact from last known good release",
    },
    howTo: [
      "Describe system, scenario, and known good steps.",
      "Open the prompt in your assistant.",
      "Test each step in staging when possible.",
      "Store the runbook next to your deploy docs.",
    ],
    faqs: sharedFaqs("ops runbook prompt"),
    benefits: [
      "Detection → response → rollback",
      "Untested steps marked",
      "Comms template included",
    ],
    guide: [
      "Write runbooks you can execute at 2 a.m.",
      "Runbooks need detection, steps, rollback, and communication. This prompt marks untested steps instead of inventing tooling.",
      "Paste only steps you have used or can test. Open the prompt in your assistant, then dry-run once.",
      "Update the runbook after every real incident.",
    ],
  },
  {
    slug: "ai-ux-critique-prompt",
    shortName: "AI UX Critique Prompt",
    tagline:
      "Critique a flow for clarity, friction, and accessibility without redesign fluff.",
    description:
      "Free AI UX critique prompt. Describe a flow or screen, then open a structured critique in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai ux critique prompt, heuristic evaluation chatgpt, product design review prompt",
    related: [
      "ai-ux-interview-prompt",
      "ai-ux-microcopy-prompt",
      "ai-accessibility-rewrite-prompt",
      "ai-user-story-prompt",
    ],
    template: `Critique this UX flow.

Product: [PRODUCT]
User goal: [GOAL]
Flow description:
[PROCESS]
Constraints: [CONSTRAINTS]
Audience: [AUDIENCE]

Return: what works, friction points, accessibility risks, prioritized fixes (P0/P1/P2), open questions.
Do not invent user research quotes.
Do not propose a full visual rebrand.`,
    defaults: {
      PRODUCT: "AI prompt tool workspace",
      GOAL: "edit placeholders and open ChatGPT with one click",
      PROCESS:
        "land on prompt page → edit fields → review filled prompt → click Open in ChatGPT",
      CONSTRAINTS: "no account; must warn that opening sends prompt to provider",
      AUDIENCE: "students, teachers, and office users new to prompt libraries",
    },
    howTo: [
      "Describe the real user goal and flow steps.",
      "Open the prompt in your assistant.",
      "Prioritize P0 fixes before visual polish.",
      "Validate with one real user if possible.",
    ],
    faqs: sharedFaqs("UX critique prompt"),
    benefits: [
      "Friction + a11y risks",
      "P0/P1/P2 fixes",
      "No fake research quotes",
    ],
    guide: [
      "Critique the job to be done, not the aesthetic mood",
      "UX critiques wander into rebrand ideas. This prompt focuses on friction, accessibility, and prioritized fixes without invented research quotes.",
      "Write the flow as users experience it. Open the prompt in your assistant, then ticket P0 items.",
      "Pair with the contrast checker and accessibility rewrite tools when copy is the issue.",
    ],
  },
  {
    slug: "ai-ux-interview-prompt",
    shortName: "AI UX Interview Prompt",
    tagline:
      "Plan a user interview with unbiased questions and a note template.",
    description:
      "Free AI UX interview prompt. Define the learning goal, then open an interview guide in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai ux interview prompt, user research guide chatgpt, customer interview questions",
    related: [
      "ai-ux-critique-prompt",
      "ai-discovery-call-prompt",
      "ai-research-brief-prompt",
      "ai-user-story-prompt",
    ],
    template: `Create a user interview guide.

Learning goal: [GOAL]
Participant profile: [AUDIENCE]
Interview length: [DURATION]
Must learn: [CRITERIA]
Biases to avoid: [MUST AVOID]

Return: intro script, consent reminder, questions (open-ended), probes, wrap-up, note-taking template.
Do not invent participants or quotes.`,
    defaults: {
      GOAL: "learn how people reuse AI prompts across ChatGPT and Claude",
      AUDIENCE: "teachers and ops staff who already use ChatGPT weekly",
      DURATION: "25",
      CRITERIA: "where prompts live today; what they edit; privacy worries; success definition",
      "MUST AVOID": "leading questions that pitch Ibrahim Tools; yes/no traps",
    },
    howTo: [
      "Write the learning goal before questions.",
      "Open the prompt in your assistant.",
      "Pilot the guide once internally.",
      "Capture notes separately from interpretation.",
    ],
    faqs: sharedFaqs("UX interview prompt"),
    benefits: [
      "Open-ended questions + probes",
      "Consent reminder included",
      "Bias avoid list",
    ],
    guide: [
      "Interview to learn, not to pitch",
      "Interview guides fail when questions sell the product. This prompt asks for open-ended questions and biases to avoid.",
      "Define must-learn criteria. Open the prompt in your assistant, then schedule real participants with consent.",
      "Do not fabricate quotes for stakeholders — use anonymized notes.",
    ],
  },
  {
    slug: "ai-ux-microcopy-prompt",
    shortName: "AI UX Microcopy Prompt",
    tagline:
      "Write UI microcopy for empty states, errors, and buttons with constraints.",
    description:
      "Free AI UX microcopy prompt. Describe the UI state, then open concise copy options in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai ux writing prompt, microcopy chatgpt, empty state copy prompt, error message prompt",
    related: [
      "ai-accessibility-rewrite-prompt",
      "ai-ux-critique-prompt",
      "ai-brand-voice-prompt",
      "character-counter",
    ],
    template: `Write UX microcopy.

UI surface: [PLATFORM]
State: [SCENARIO]
User goal: [GOAL]
Voice: [VOICE]
Constraints: [CONSTRAINTS]
Must include: [MUST INCLUDE]

Return 5 options for: headline, body (1–2 sentences), primary button, secondary button.
Do not blame the user.
Keep legal/privacy meaning accurate.`,
    defaults: {
      PLATFORM: "AI prompt workspace",
      SCENARIO: "empty filled-prompt preview before placeholders are edited",
      GOAL: "help the user start editing example prefills confidently",
      VOICE: "clear, calm, practical",
      CONSTRAINTS: "under 90 characters for headline; mention examples are editable",
      "MUST INCLUDE": "nothing is uploaded until they open an assistant",
    },
    howTo: [
      "Describe the UI state and hard length limits.",
      "Open the prompt in your assistant.",
      "Check character counts in context.",
      "Review privacy wording with a human.",
    ],
    faqs: sharedFaqs("UX microcopy prompt"),
    benefits: [
      "Headline + body + buttons",
      "Non-blaming error style",
      "Length-aware options",
    ],
    guide: [
      "Microcopy that helps the next click",
      "Empty states and errors need calm, specific next actions. This prompt returns headline/body/button sets with constraints.",
      "State the user goal. Open the prompt in your assistant, then test copy in the real UI width.",
      "Keep privacy claims exact — do not soften them for conversion.",
    ],
  },
  {
    slug: "ai-nda-checklist-prompt",
    shortName: "AI NDA Checklist Prompt",
    tagline:
      "Generate questions to ask counsel before signing an NDA — not legal advice.",
    description:
      "Free AI NDA checklist prompt. Note your situation, then open counsel-ready questions in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai nda checklist prompt, nda review questions chatgpt, mutual nda checklist",
    related: [
      "ai-contract-plain-english-prompt",
      "ai-risk-assessment-prompt",
      "ai-policy-draft-prompt",
      "ai-vendor-comparison-prompt",
    ],
    template: `Create an NDA review checklist for counsel.

Our role: [ROLE]
Counterparty type: [AUDIENCE]
Deal context: [CONTEXT]
Jurisdiction note: [JURISDICTION]
Special concerns: [RISKS]

Return:
- questions to ask a qualified lawyer
- commercial points to confirm
- red-flag themes to watch
Include: This is not legal advice.
Do not invent statutes or “standard” clauses as guarantees.`,
    defaults: {
      ROLE: "startup sharing product roadmap under a mutual NDA",
      AUDIENCE: "potential enterprise pilot partner",
      CONTEXT: "pilot discussion; limited technical architecture disclosure",
      JURISDICTION: "[TO CONFIRM]",
      RISKS: "residuals clauses; unilateral termination; over-broad definition of confidential information",
    },
    howTo: [
      "Describe your role and deal context.",
      "Open the prompt in your assistant.",
      "Take the question list to a qualified lawyer.",
      "Do not sign based on AI output alone.",
    ],
    faqs: [
      ...sharedFaqs("NDA checklist prompt"),
      faq(
        "Is this legal advice?",
        "No. It prepares questions for a qualified lawyer in your jurisdiction.",
      ),
    ],
    benefits: [
      "Counsel-ready question list",
      "Red-flag themes",
      "Explicit non-advice disclaimer",
    ],
    guide: [
      "Prepare for counsel, do not replace counsel",
      "NDA checklists should produce questions, not fake legal certainty. This prompt forbids inventing statutes.",
      "Fill deal context. Open the prompt in your assistant, then review with a lawyer before signing.",
      "Keep highly sensitive drafts off public models when policy requires private review.",
    ],
  },
  {
    slug: "ai-meeting-agenda-prompt",
    shortName: "AI Meeting Agenda Prompt",
    tagline:
      "Build a timed agenda with outcomes, owners, and pre-reads.",
    description:
      "Free AI meeting agenda prompt. Set goal and attendees, then open a timed agenda in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai meeting agenda prompt, chatgpt meeting agenda, facilitation agenda template",
    related: [
      "ai-meeting-minutes-prompt",
      "ai-action-items-prompt",
      "ai-project-status-prompt",
      "ai-discovery-call-prompt",
    ],
    template: `Create a meeting agenda.

Meeting goal: [GOAL]
Attendees / roles: [AUDIENCE]
Duration: [DURATION]
Must-decide items: [MUST INCLUDE]
Pre-reads: [FACTS]
Tone: [TONE]

Return timed agenda, desired outcomes, owner per section, and parking lot rules.
Do not invent attendees or decisions.`,
    defaults: {
      GOAL: "decide whether to ship finance & sales AI prompts this week",
      AUDIENCE: "founder, eng, content",
      DURATION: "25",
      "MUST INCLUDE": "scope freeze, SEO checklist, privacy wording for finance prompts",
      FACTS: "draft prompts ready; build passes; need final tag labels review",
      TONE: "decisive and respectful of time",
    },
    howTo: [
      "State the decision goal and duration.",
      "List must-decide items only.",
      "Open the prompt in your assistant.",
      "Send agenda with pre-reads before the meeting.",
    ],
    faqs: sharedFaqs("meeting agenda prompt"),
    benefits: [
      "Timed sections with owners",
      "Outcomes before topics",
      "Parking lot rules",
    ],
    guide: [
      "Agenda for decisions, not status theater",
      "Good agendas put decisions first and assign owners. This prompt asks for must-decide items and parking-lot rules.",
      "Keep duration honest. Open the prompt in your assistant, then cut topics that lack an owner.",
      "Follow with the meeting minutes prompt after the call.",
    ],
  },
  {
    slug: "ai-grant-application-prompt",
    shortName: "AI Grant Application Prompt",
    tagline:
      "Outline a grant narrative from eligibility facts without invented impact metrics.",
    description:
      "Free AI grant application prompt. Supply eligibility and project facts, then open a narrative outline in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai grant writing prompt, chatgpt grant application, nonprofit funding narrative prompt",
    related: [
      "ai-research-brief-prompt",
      "ai-budget-variance-prompt",
      "ai-pitch-deck-prompt",
      "ai-content-check-prompt",
    ],
    template: `Outline a grant application narrative.

Funder / program: [NAME]
Eligibility facts: [FACTS]
Project: [PROJECT]
Budget facts allowed: [BUDGET]
Impact evidence allowed: [EVIDENCE]
Constraints: [CONSTRAINTS]

Return: need statement, project design, outcomes, budget narrative checklist, risks.
Do not invent beneficiaries, partners, or metrics.
Mark gaps [TO CONFIRM].`,
    defaults: {
      NAME: "local digital skills grant [TO CONFIRM]",
      FACTS: "org teaches practical AI workshops; serves educators and operators",
      PROJECT: "expand free AI prompt literacy workshops with privacy-first tooling demos",
      BUDGET: "facilitator time and venue [TO CONFIRM]; software remains free tier",
      EVIDENCE: "prior workshop attendance and qualitative feedback [TO CONFIRM numbers]",
      CONSTRAINTS: "no fabricated impact statistics; align to funder education goals",
    },
    howTo: [
      "Paste only true eligibility and evidence facts.",
      "Open the prompt in your assistant.",
      "Fill every [TO CONFIRM] from records.",
      "Have a human editor verify funder fit.",
    ],
    faqs: sharedFaqs("grant application prompt"),
    benefits: [
      "Narrative sections funders expect",
      "No invented impact metrics",
      "Budget checklist included",
    ],
    guide: [
      "Grant narratives need evidence, not embroidery",
      "Grant writing is high-risk for invented impact. This prompt forbids fabricated beneficiaries and metrics.",
      "Gather eligibility docs first. Open the prompt in your assistant, then complete numbers from real records.",
      "Follow the funder’s official template over any AI outline structure.",
    ],
  },
];

export const AI_PROMPT_BY_SLUG: Record<string, AiPromptMeta> = Object.fromEntries(
  PROMPTS.map((p) => [p.slug, p]),
);

export const AI_PROMPT_NOTES: Record<string, [string, string, string, string]> =
  Object.fromEntries(PROMPTS.map((p) => [p.slug, p.guide]));

export const AI_PROMPT_TOOLS: ToolDefinition[] = PROMPTS.map((p) => {
  const tags = tagsForPrompt(p.slug);
  const tagLabels = tags.map((t) => AI_AUDIENCE_TAGS[t].label);
  return {
    slug: p.slug,
    name: `${p.shortName} — Free AI Prompt`,
    shortName: p.shortName,
    tagline: p.tagline,
    description: p.description,
    keywords: [p.keywords, ...tagLabels, "best for " + tagLabels.join(", ")]
      .filter(Boolean)
      .join(", "),
    category: "ai" as const,
    icon: "Sparkles",
    related: p.related,
    howTo: p.howTo,
    faqs: p.faqs,
    benefits: p.benefits,
    tags,
  };
});

export function getAiPrompt(slug: string) {
  return AI_PROMPT_BY_SLUG[slug];
}

export function isAiPromptSlug(slug: string) {
  return Boolean(AI_PROMPT_BY_SLUG[slug]);
}

/** Assert every prompt has at least one audience tag. */
export function assertPromptTagsComplete() {
  const missing = PROMPTS.filter((p) => !tagsForPrompt(p.slug).length).map(
    (p) => p.slug,
  );
  if (missing.length) {
    throw new Error(`AI prompts missing audience tags: ${missing.join(", ")}`);
  }
}
