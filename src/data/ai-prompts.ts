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
  | "legal"
  | "social";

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
  social: {
    label: "Social Media",
    blurb:
      "Platform-native posts for LinkedIn, X, Instagram, Facebook, TikTok, and more.",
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
  "ai-social-captions-prompt": ["social", "marketing", "creators"],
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
  "ai-linkedin-post-prompt": ["social", "marketing", "founders", "writers"],
  "ai-x-post-prompt": ["social", "marketing", "creators", "founders"],
  "ai-instagram-caption-prompt": ["social", "marketing", "creators"],
  "ai-facebook-post-prompt": ["social", "marketing", "support", "office"],
  "ai-multi-platform-post-prompt": ["social", "marketing", "creators", "founders"],
  "ai-reels-script-prompt": ["social", "creators", "marketing"],
  "ai-tiktok-script-prompt": ["social", "creators", "marketing"],
  "ai-youtube-metadata-prompt": ["social", "creators", "seo", "marketing"],
  "ai-threads-post-prompt": ["social", "marketing", "creators", "writers"],
  "ai-reddit-post-prompt": ["social", "marketing", "research", "founders"],
  "ai-pinterest-pin-prompt": ["social", "marketing", "seo", "creators"],
  "ai-carousel-slides-prompt": ["social", "marketing", "creators", "design"],
  "ai-hashtag-strategy-prompt": ["social", "marketing", "seo", "creators"],
  "ai-content-calendar-prompt": ["social", "marketing", "operations", "creators"],
  "ai-social-bio-prompt": ["social", "marketing", "founders", "writers"],
  "ai-community-reply-prompt": ["social", "support", "marketing", "office"],
  "ai-whatsapp-broadcast-prompt": ["social", "marketing", "support", "sales"],
};

/** "answer" caps the whole reply; "each" caps every deliverable separately. */
export type WordLimitScope = "answer" | "each";

export type AiPromptMeta = {
  slug: string;
  shortName: string;
  tagline: string;
  description: string;
  keywords: string;
  related: string[];
  template: string;
  defaults: Record<string, string>;
  /** Fields that are removed from the prompt when left blank. */
  optional?: string[];
  /**
   * Whether an optional word limit caps the whole answer or each deliverable.
   * Prompts that return several posts use "each" so a cap does not starve them.
   */
  wordLimitScope?: WordLimitScope;
  /** Per-prompt control type. Overrides the shared field registry. */
  fields?: Record<string, FieldSpec>;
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
  PLATFORM:
    "The platform this is for. Pick every one that applies — instructions are kept only for the ones you select, and you can add one that is not listed.",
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
  "SOURCE LANG": "Language of the input text. Pick from the list or type it; use “Auto-detect from the text” if you are unsure.",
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
  "TARGET LANG": "Language to translate into — pick from 90 options or type a dialect of your own.",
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
  // Response controls — optional on every prompt.
  "WORD LIMIT":
    "Optional. Caps length. When a prompt returns several posts or items, the cap applies to each one, not the whole answer. Leave blank and no length limit is sent at all.",
  "DETAIL LEVEL": "Optional. How deep the answer should go. Leave blank to let the assistant decide.",
  "OUTPUT LANGUAGE": "Optional. Pick from 90 languages or type your own (including a dialect or mix like “Roman Urdu”). The answer comes back in that language's own script and idiom. Leave blank to answer in the prompt's language.",
  "READING LEVEL": "Optional. Vocabulary and sentence complexity for the reader. Leave blank to skip.",
  // Social and content fields.
  "POST GOAL": "What this post should achieve: saves, replies, qualified clicks, signups — pick one.",
  POV: "Your actual opinion or angle. This is what makes the post yours instead of generic.",
  "EMOJI RULE": "Optional. How many emoji and where. Leave blank to send no emoji instruction.",
  LINK: "The exact URL to include. If the field is marked optional, leave it blank and every link instruction is removed. Otherwise the prompt tells the model where that URL must appear so it is not dropped.",
  VISUAL: "Describe what is genuinely in your image or video so captions and alt text stay honest.",
  SURFACE: "Where it posts: business Page, Group, Channel, or broadcast list.",
  "UI SURFACE":
    "The product screen or flow the copy lives in, e.g. onboarding, settings, checkout.",
  "HOOK STYLE": "Optional. Hook angle to lead with: problem callout, result first, or mild contrarian.",
  KEYWORDS: "Optional. Supporting keywords to work in naturally — never as a comma dump.",
  SUBREDDIT: "The exact subreddit, e.g. r/productivity. Style and rules differ sharply between them.",
  DISCLOSURE: "Your honest relationship to the subject (founder, employee, customer, none).",
  PILLARS: "Recurring content themes you post about, separated by commas.",
  CADENCE: "Posts per week per platform that you can genuinely sustain.",
  COMMENT: "Paste the comment or DM exactly as received, including tone.",
  SENTIMENT: "How the sender feels: curious, sceptical, frustrated, abusive.",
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

const PLACEHOLDER_PATTERN = /\[([A-Z0-9][A-Z0-9_ /-]{0,60})\]/g;

/** Optional controls appended to every prompt; blank ones drop out entirely. */
export const GLOBAL_OPTIONAL_KEYS = [
  "WORD LIMIT",
  "DETAIL LEVEL",
  "OUTPUT LANGUAGE",
  "READING LEVEL",
] as const;

/**
 * Languages offered for output and translation fields. The most requested sit
 * at the top; the rest are alphabetical. Fields stay free-text, so a language
 * or dialect that is missing can still be typed in.
 */
export const LANGUAGE_CHOICES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Arabic",
  "Urdu",
  "Hindi",
  "Chinese (Simplified)",
  "Portuguese (Brazil)",
  "Russian",
  "Japanese",
  "Indonesian",
  "Afrikaans",
  "Albanian",
  "Amharic",
  "Armenian",
  "Azerbaijani",
  "Basque",
  "Belarusian",
  "Bengali",
  "Bosnian",
  "Bulgarian",
  "Burmese",
  "Catalan",
  "Chinese (Traditional)",
  "Croatian",
  "Czech",
  "Danish",
  "Dutch",
  "Estonian",
  "Filipino (Tagalog)",
  "Finnish",
  "Georgian",
  "Greek",
  "Gujarati",
  "Haitian Creole",
  "Hausa",
  "Hebrew",
  "Hungarian",
  "Icelandic",
  "Igbo",
  "Irish",
  "Italian",
  "Javanese",
  "Kannada",
  "Kazakh",
  "Khmer",
  "Kinyarwanda",
  "Korean",
  "Kurdish (Kurmanji)",
  "Kyrgyz",
  "Lao",
  "Latvian",
  "Lithuanian",
  "Macedonian",
  "Malay",
  "Malayalam",
  "Maltese",
  "Marathi",
  "Mongolian",
  "Nepali",
  "Norwegian (Bokmål)",
  "Odia",
  "Pashto",
  "Persian (Farsi)",
  "Polish",
  "Portuguese (Portugal)",
  "Punjabi (Gurmukhi)",
  "Punjabi (Shahmukhi)",
  "Romanian",
  "Roman Urdu",
  "Serbian",
  "Sindhi",
  "Sinhala",
  "Slovak",
  "Slovenian",
  "Somali",
  "Swahili",
  "Swedish",
  "Tamil",
  "Telugu",
  "Thai",
  "Turkish",
  "Ukrainian",
  "Uzbek",
  "Vietnamese",
  "Welsh",
  "Xhosa",
  "Yoruba",
  "Zulu",
];

/** Platforms offered wherever a prompt asks which feeds to write for. */
export const SOCIAL_PLATFORMS = [
  "LinkedIn",
  "X (Twitter)",
  "Instagram",
  "Facebook",
  "TikTok",
  "YouTube",
  "Threads",
  "Reddit",
  "Pinterest",
  "WhatsApp Channel",
];

/** How a placeholder is edited in the form. */
export type FieldKind = "text" | "textarea" | "select" | "multiselect" | "combobox";

export type FieldSpec = {
  kind: FieldKind;
  options?: string[];
  /** Multiselect only: let the user add platforms/values not in the list. */
  allowCustom?: boolean;
};

/**
 * Input type per placeholder. Anything not listed falls back to a text input,
 * or a textarea when the key is in LONG_FIELDS on the client.
 */
export const FIELD_SPECS: Record<string, FieldSpec> = {
  PLATFORM: {
    kind: "multiselect",
    options: SOCIAL_PLATFORMS,
    allowCustom: true,
  },
  "WORD LIMIT": {
    kind: "combobox",
    options: ["50", "100", "150", "200", "300", "500", "800", "1200", "2000"],
  },
  "DETAIL LEVEL": {
    kind: "select",
    options: [
      "Brief — essentials only",
      "Standard — balanced detail",
      "Deep dive — thorough with reasoning summary",
    ],
  },
  "READING LEVEL": {
    kind: "select",
    options: [
      "Plain language (grade 8)",
      "Professional (grade 10–12)",
      "Expert / technical",
    ],
  },
  "OUTPUT LANGUAGE": { kind: "combobox", options: LANGUAGE_CHOICES },
  "TARGET LANG": { kind: "combobox", options: LANGUAGE_CHOICES },
  "SOURCE LANG": {
    kind: "combobox",
    options: ["Auto-detect from the text", ...LANGUAGE_CHOICES],
  },
  SURFACE: {
    kind: "combobox",
    options: [
      "business Page",
      "Group",
      "Event",
      "WhatsApp Channel",
      "broadcast list",
    ],
  },
  "HOOK STYLE": {
    kind: "combobox",
    options: [
      "problem callout",
      "result first",
      "mild contrarian",
      "short story open",
      "question open",
    ],
  },
  SENTIMENT: {
    kind: "combobox",
    options: [
      "curious",
      "sceptical but reasonable",
      "frustrated",
      "angry",
      "abusive or bait",
      "positive",
    ],
  },
  "HASHTAG RULE": {
    kind: "combobox",
    options: [
      "platform-appropriate only: 3–5 on LinkedIn and Instagram, none on X",
      "3 relevant hashtags, no generic tags",
      "none at all",
      "branded tag plus 2 niche tags",
    ],
  },
  "EMOJI RULE": {
    kind: "combobox",
    options: [
      "none",
      "one at most",
      "sparingly, only to separate sections",
      "friendly, 2–3 maximum",
    ],
  },
  TONE: {
    kind: "combobox",
    options: [
      "plain and direct",
      "warm and practical",
      "formal and precise",
      "confident, no hype",
      "friendly and conversational",
    ],
  },
};

/** Wraps a region that is removed entirely when none of its options are set. */
const BLOCK_START = "<!--optional-->";
const BLOCK_END = "<!--/optional-->";
/** `<!--when:KEY=Value-->` keeps a region only when that field selects Value. */
const WHEN_START = /^<!--when:([A-Z0-9][A-Z0-9_ /-]{0,60})=(.+?)-->$/;
const WHEN_END = "<!--/when-->";

const RESPONSE_CONTROLS = (scope: WordLimitScope) => `${BLOCK_START}
Response controls — these are hard requirements, not suggestions:
${
  scope === "each"
    ? "Hard word limit: [WORD LIMIT] words per deliverable — each platform or item counts separately, and headings, counts, and the closing lines are excluded. Cut detail rather than running long, and never drop a requested section to save words."
    : "Hard word limit: [WORD LIMIT] words. Do not exceed it; cut detail rather than running long."
}
Depth: [DETAIL LEVEL]
Write the entire answer in [OUTPUT LANGUAGE], using that language's own script, idiom, and punctuation — not a literal translation of English phrasing. Keep proper nouns, brand names, and code unchanged.
Reading level: [READING LEVEL]
${BLOCK_END}`;

const QUALITY_BAR = `Operating rules:
- Think it through internally; return only the finished, decision-ready output.
- Use only the facts I gave you. Never invent names, numbers, quotes, sources, dates, or results; write unknowns as [TO CONFIRM].
- Be concrete and specific. No filler, no hype, no restating this prompt.
- Follow every format instruction exactly; if two conflict, follow the more specific one and say so in one line.
- If something essential is missing, ask up to 2 questions before answering; otherwise state your assumptions and proceed.
- Review your own draft once, fix its weakest part, and return only the improved version.
- End with two short lines: "Assumptions:" and "Not verified:".`;

/** Compose the full prompt sent to an assistant: brief + controls + quality bar. */
export function composeTemplate(
  base: string,
  scope: WordLimitScope = "answer",
) {
  return `${base.trim()}\n\n${RESPONSE_CONTROLS(scope)}\n\n${QUALITY_BAR}\n`;
}

/** Split a comma/semicolon/newline separated field into trimmed values. */
export function splitList(value: string | undefined): string[] {
  return (value || "")
    .split(/[,;\n|]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const normalizeOption = (s: string) =>
  s
    .toLowerCase()
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** True when a multi-value field has selected `option` (tolerant matching). */
export function listIncludes(value: string | undefined, option: string) {
  const want = normalizeOption(option);
  const wantWords = want.split(" ").filter((w) => w.length > 2);
  return splitList(value).some((raw) => {
    const got = normalizeOption(raw);
    if (got === want || got.includes(want) || want.includes(got)) return true;
    const gotWords = got.split(" ");
    return wantWords.some((w) => gotWords.includes(w));
  });
}

/** Extract unique [PLACEHOLDER] keys in document order. */
export function extractPlaceholders(template: string): string[] {
  const keys: string[] = [];
  const seen = new Set<string>();
  for (const match of template.matchAll(PLACEHOLDER_PATTERN)) {
    const key = match[1];
    if (PROMPT_MARKERS.has(key) || seen.has(key)) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}

const isBlank = (v: string | undefined) => !v || v.trim() === "";

function substitute(line: string, values: Record<string, string>) {
  return line.replace(PLACEHOLDER_PATTERN, (full, key) => {
    if (PROMPT_MARKERS.has(key)) return full;
    if (!Object.prototype.hasOwnProperty.call(values, key)) return full;
    // Empty required values keep the bracket so gaps stay visible.
    return isBlank(values[key]) ? full : values[key];
  });
}

type Frame = {
  kind: "optional" | "when";
  lines: string[];
  /** Optional blocks survive only if a placeholder inside them was filled. */
  filled: number;
  /** When blocks survive only if their condition matched. */
  keep: boolean;
};

/**
 * Replace editable [KEY] tokens.
 *
 * Three removal rules keep the prompt free of noise:
 * - a line is dropped when one of its optional placeholders is blank;
 * - an `<!--optional-->` block is dropped when none of its options were filled;
 * - a `<!--when:KEY=Value-->` block is dropped unless KEY selects Value, so a
 *   prompt only carries briefs for the platforms actually chosen.
 */
export function fillPromptTemplate(
  template: string,
  values: Record<string, string>,
  optionalKeys: Iterable<string> = GLOBAL_OPTIONAL_KEYS,
) {
  const optional = new Set(optionalKeys);
  const lineSurvives = (line: string) =>
    ![...line.matchAll(PLACEHOLDER_PATTERN)].some(
      ([, key]) =>
        optional.has(key) && !PROMPT_MARKERS.has(key) && isBlank(values[key]),
    );

  const out: string[] = [];
  const stack: Frame[] = [];
  const top = () => stack[stack.length - 1];

  const emit = (line: string, hasPlaceholder: boolean) => {
    const frame = top();
    if (!frame) {
      out.push(line);
      return;
    }
    frame.lines.push(line);
    if (hasPlaceholder) frame.filled++;
  };

  for (const line of template.split("\n")) {
    const trimmed = line.trim();

    if (trimmed === BLOCK_START) {
      stack.push({ kind: "optional", lines: [], filled: 0, keep: true });
      continue;
    }

    const whenMatch = trimmed.match(WHEN_START);
    if (whenMatch) {
      const [, key, option] = whenMatch;
      // An unfilled controlling field keeps every branch, so the prompt still
      // makes sense before the user picks anything.
      const keep = isBlank(values[key])
        ? true
        : listIncludes(values[key], option);
      stack.push({ kind: "when", lines: [], filled: 0, keep });
      continue;
    }

    if (trimmed === BLOCK_END || trimmed === WHEN_END) {
      const frame = stack.pop();
      if (!frame) continue;
      const survives =
        frame.kind === "optional" ? frame.filled > 0 : frame.keep;
      if (!survives) continue;
      const parent = top();
      if (parent) {
        parent.lines.push(...frame.lines);
        parent.filled += frame.filled;
      } else {
        out.push(...frame.lines);
      }
      continue;
    }

    const hasPlaceholder = PLACEHOLDER_PATTERN.test(line);
    PLACEHOLDER_PATTERN.lastIndex = 0;
    if (!lineSurvives(line)) continue;
    emit(substitute(line, values), hasPlaceholder);
  }

  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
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

/**
 * Platform briefs embedded in social prompts. These encode how each feed
 * actually reads: visible-text cuts, hard limits, and tag conventions.
 * Platforms change these, so every brief tells the model to flag suspected
 * changes instead of silently ignoring the constraint.
 */
const PLATFORM_LIMITS = {
  linkedin: `LinkedIn brief: 3,000-character maximum, but only ~210 characters show before "see more" — the hook must work alone. Best-performing length is usually 900–1,600 characters. Short lines with white space; no walls of text. 3–5 specific hashtags at the end. Outbound links suppress reach, so put links in the first comment. Professional but human; no engagement bait.`,
  x: `X (Twitter) brief: 280 characters per post on the free tier. Threads work best at 5–9 posts, where post 1 must stand alone and every later post carries one idea. 0–2 hashtags maximum — most strong accounts use none. Links reduce reach in the hook post, so put them in a reply. No thread-bait phrasing.`,
  instagram: `Instagram brief: caption maximum 2,200 characters, but only ~125 characters show before "more" — the first line is the whole pitch. Saves and shares matter more than likes. 3–5 hashtags in the caption and the rest in the first comment, maximum ~12 that are genuinely relevant. Always supply alt text under 125 characters. Carousels allow up to 20 slides; Reels favour 15–60 seconds.`,
  facebook: `Facebook brief: the hard cap is 63,206 characters. Short posts of 40–80 characters win for consumer, local, and community topics — but that is a ceiling for casual audiences, not a target for every post. A professional, financial, or technical audience needs context: write 600–1,200 characters across 3–5 short paragraphs and never reduce the post to a single line for them. Plain language, no jargon walls. Hashtags add little (0–2). Links are not penalised here, so the URL goes in the body, and a shared link needs a preview headline that stands alone. In Groups, contribute first and keep promotion minimal.`,
  tiktok: `TikTok brief: caption up to 2,200 characters but practical captions stay under 150. The hook must land within the first 1–2 seconds, visually and verbally. On-screen text under 8 words per card, kept clear of UI safe zones at the edges. 2–4 discovery-relevant hashtags. Native, casual delivery — ad voice is penalised by viewers. No earnings, health, or results claims.`,
  youtube: `YouTube brief: title limit 100 characters but keep under 60 so it is not truncated. Only the first ~150 characters of the description show before "show more". Descriptions allow 5,000 characters. Chapters need a 0:00 first entry and real timestamps. 8–12 tags, specific before generic. Thumbnail text works best at 3–4 words. Titles must match what the video delivers.`,
  threads: `Threads brief: 500 characters per post. Conversational first-person writing outperforms broadcast copy, and replies drive most reach. At most one hashtag — hashtag stacking looks out of place here. Do not repost X copy verbatim; the feed is slower and chattier.`,
  reddit: `Reddit brief: title limit 300 characters, written in that subreddit's native style. Contribution must come before promotion, and affiliation must be disclosed honestly. Marketing voice, emoji headers, and exclamation stacking get downvoted or removed. Subreddit rules override every general guideline. A two-sentence TL;DR helps on long posts.`,
  pinterest: `Pinterest brief: it behaves like a visual search engine. Pin title limit 100 characters but only ~40 show, so front-load the primary keyword. Description limit 500 characters, written as natural sentences with supporting keywords and no stuffing. Hashtags are mostly ineffective here. Vertical 2:3 images with 3–5 words of text overlay. Pin, description, and landing page must match.`,
  whatsapp: `WhatsApp brief: messages arrive beside personal chats, so stay under about 400 characters with one clear action. One link maximum, and say where it goes. No mass-forward tone, no all-caps urgency, no false familiarity. Send only to people who opted in, and keep muting or opting out easy.`,
  shortVideo: `Vertical video brief: 9:16 framing, 15–60 seconds. The first 2 seconds decide retention, so open on the value with no introduction. Budget roughly 2.5 spoken words per second. On-screen text under 8 words per card and clear of UI safe zones. End with a payoff or a loop rather than a sign-off.`,
  carouselBy: {
    linkedin: `LinkedIn carousel — best at 8–12 slides, 4:5 or 1:1. One idea per slide, a headline of 8 words or fewer, a supporting line under 20 words. Slide 1 promises a specific outcome; the last slide carries the CTA. Put the URL in the first comment, not in the document.`,
    instagram: `Instagram carousel — up to 20 slides at 4:5. One idea per slide, headline readable at thumbnail size. The caption's first line must work before the ~125-character cut, with alt text under 125 characters. The URL is not clickable: point to the bio link.`,
  },
  hashtagBy: {
    linkedin: `LinkedIn hashtags — 3–5 specific tags at the end. No generic motivation tags.`,
    x: `X hashtags — 0–2, and usually none. Extra tags do not help reach.`,
    instagram: `Instagram hashtags — a mixed-size set of about 8–12 relevant tags: 3–5 in the caption, the rest in the first comment.`,
    facebook: `Facebook hashtags — they add little. Use 0–2 at most.`,
    tiktok: `TikTok hashtags — 2–4 tags that name the topic. Do not stuff a block.`,
    youtube: `YouTube tags — 8–12 in the tag field, specific before generic. These are not hashtags in the title.`,
    threads: `Threads hashtags — none, or one. Stacking looks out of place.`,
    reddit: `Reddit hashtags — none. They read as marketing.`,
    pinterest: `Pinterest hashtags — skip them. Put the keyword in the title and the description.`,
    whatsapp: `WhatsApp hashtags — none.`,
  },
  bioBy: {
    linkedin: `LinkedIn bio — headline 220 characters (this is the searchable line) and About 2,600.`,
    x: `X bio — 160 characters.`,
    instagram: `Instagram bio — 150 characters, plus a searchable name field of 30. The link in bio is the only clickable URL.`,
    facebook: `Facebook bio — the Page intro is what people see, so lead with what you do and who it is for. The longer About can wait.`,
    tiktok: `TikTok bio — 80 characters.`,
    youtube: `YouTube bio — channel description up to 1,000 characters; the first lines are what search shows.`,
    threads: `Threads bio — 150 characters.`,
    reddit: `Reddit bio — the profile is rarely read. One plain sentence, and no promotion.`,
    pinterest: `Pinterest bio — About up to 500 characters, written around the keyword a searcher would type.`,
    whatsapp: `WhatsApp Channel bio — one or two lines on what updates arrive and how often.`,
  },
  calendarBy: {
    linkedin: `LinkedIn — a text or document post, 3–5 hashtags, link in the first comment.`,
    x: `X — a 280-character post or a short thread, 0–2 hashtags, link in the last post.`,
    instagram: `Instagram — a caption whose first line stands alone, link in the bio.`,
    facebook: `Facebook — a short post for a consumer audience, or 600–1,200 characters when the audience is professional. Link in the body.`,
    tiktok: `TikTok — a short video with a caption under 150 characters. Link in the bio.`,
    youtube: `YouTube — a title under 60 characters and the link in the first description line.`,
    threads: `Threads — under 500 characters, conversational, at most one hashtag.`,
    reddit: `Reddit — contribution before promotion, a native title, and an honest disclosure.`,
    pinterest: `Pinterest — the keyword in the title, no hashtags, and the URL as the pin destination.`,
    whatsapp: `WhatsApp — under about 400 characters, one link, and only an audience that opted in.`,
  },
  reelsBy: {
    instagram: `Instagram packaging — the caption's first line must work before the ~125-character cut. 3–5 hashtags. Alt text under 125 characters. The URL is not clickable: point to the bio link.`,
    youtube: `YouTube Shorts packaging — title under 60 characters, the URL in the first description line, and 3–5 specific tags. The title must match the video.`,
    tiktok: `TikTok packaging — caption under 150 characters, 2–4 hashtags, and the spoken hook must match the first 2 seconds. The URL is not clickable: point to the bio link.`,
  },
  /**
   * Mid-length briefs for prompts that carry several platforms at once. Each
   * one states where the link belongs, because that is the detail models drop.
   */
  multi: {
    linkedin: `LinkedIn — 3,000-char cap, but only ~210 chars show before "see more"; aim for 900–1,600 chars in short lines. Professional but human, 3–5 specific hashtags. Outbound links suppress reach: keep the URL out of the body, put it in the first comment, and say "link in the first comment" in the post.`,
    x: `X (Twitter) — 280 chars per post. If the idea needs more room, write a 5–9 post thread where post 1 stands alone and each later post carries one idea. 0–2 hashtags, usually none. Keep the URL out of post 1; put it in the last post or a reply.`,
    instagram: `Instagram — caption cap 2,200 chars with only ~125 visible before "more"; aim for 600–1,200 chars so it earns saves. 3–5 hashtags in the caption, up to 7 more in the first comment. Caption links are not clickable: point to the bio link and give the exact bio-link text. Always add alt text under 125 chars.`,
    facebook: `Facebook — 40–80 chars wins for consumer, local, and community topics, but that is a ceiling for casual audiences, not a target. For a professional, financial, or technical audience write 600–1,200 chars in 3–5 short paragraphs, never a one-line post. Plain language, 0–2 hashtags. Links are not penalised: put the URL in the body and give the link-preview headline.`,
    tiktok: `TikTok — caption under 150 chars, hook inside the first 1–2 seconds, on-screen text at 8 words or fewer per card and clear of UI safe zones, 2–4 discovery hashtags, native delivery rather than ad voice, no earnings or health claims. Caption links are not clickable: point to the bio link.`,
    youtube: `YouTube — title under 60 chars so it is not truncated; only the first ~150 chars of the description show before "show more". Give title, description, 8–12 specific tags, and chapters from 0:00 if timestamps exist. Put the URL in the first description line.`,
    threads: `Threads — 500 chars per post, conversational first person rather than broadcast copy, at most one hashtag, never a verbatim repost of the X version. Links are clickable here, so put the URL on the last line.`,
    reddit: `Reddit — title up to 300 chars in that subreddit's native style; contribution before promotion; disclose any affiliation in one plain line; add a two-sentence TL;DR on long posts. No marketing voice or emoji headers. Put the URL in the body only where the subreddit allows it, and flag that it may not.`,
    pinterest: `Pinterest — a visual search engine: front-load the primary keyword so the first ~40 chars of the title carry the meaning (100-char cap), write a 500-char description in natural sentences with supporting keywords and no stuffing, skip hashtags. The URL is the pin destination, and pin, description, and landing page must match.`,
    whatsapp: `WhatsApp Channel — stay under ~400 chars with one clear action, since it lands beside personal chats. One link in the body and say where it goes. No mass-forward tone, no all-caps urgency, opted-in recipients only.`,
  },
} as const;

/** Labels a `<!--when:PLATFORM=…-->` block matches against the multi-select. */
const PLATFORM_LABEL = {
  linkedin: "LinkedIn",
  x: "X (Twitter)",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  threads: "Threads",
  reddit: "Reddit",
  pinterest: "Pinterest",
  whatsapp: "WhatsApp Channel",
} as const;

/**
 * One conditional block per brief. Filling the prompt keeps a block only when
 * that option is selected, so a LinkedIn request never carries a TikTok rule.
 */
function whenBlocks(
  briefs: { readonly [key: string]: string },
  field = "PLATFORM",
) {
  return Object.entries(briefs)
    .map(([key, body]) => {
      const label =
        field === "PLATFORM"
          ? PLATFORM_LABEL[key as keyof typeof PLATFORM_LABEL] ?? key
          : key;
      return `<!--when:${field}=${label}-->\n${body}\n<!--/when-->`;
    })
    .join("\n");
}

const AD_CHANNEL_LIMITS: Record<string, string> = {
  "Google Search RSA":
    "Google Search RSA — up to 15 headlines of about 30 characters and up to 4 descriptions of about 90. Put the offer in the headline, not after it.",
  "Meta feed":
    "Meta feed — primary text truncates near 125 characters, so the offer goes in that first line. Headline about 40 characters.",
  "LinkedIn ads":
    "LinkedIn ads — intro text truncates near 150 characters, headline about 70, description about 100. Professional, and no hype.",
  "X ads":
    "X ads — the post stays under 280 characters, and shorter performs. One idea, and no hashtag stack.",
};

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
    template: `Act as an art director who writes image briefs a photographer or illustrator could execute without asking questions.

Create ONE high-resolution [ASPECT RATIO] image for [USE CASE].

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

Do not invent statistics. Mark unknown facts as [TO CONFIRM]. Keep language skimmable for [TIME LIMIT] minutes of speaking.
Write every slide in full. A word cap applies per slide, not to the deck.`,
    wordLimitScope: "each",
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
    optional: ["TONE"],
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
    template: `Act as a meticulous line editor and fact-checker who flags problems precisely instead of rewriting everything.

Review the draft below as a careful editor.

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
    template: `Act as a data engineer who produces clean, consistently typed sample data with no hidden formatting traps.

Create a CSV dataset.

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
    template: `Act as an experienced minute-taker who records only what was said and decided, never what was implied.

From these notes, prepare:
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
    optional: ["TONE"],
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
    template: `Act as a communications adviser who writes email that gets a decision in one read.

Draft an email.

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
    optional: ["LENGTH", "TONE"],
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

Write every section. A word cap applies per section, not to the whole lesson.

Avoid: [AVOID]
Do not invent required readings or institutional rules.`,
    wordLimitScope: "each",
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
    template: `Act as a curriculum designer who sequences learning so each week depends on the last.

Create a [WEEK COUNT]-week course plan.

Course: [COURSE NAME]
Level: [LEVEL]
Contact hours per week: [CONTACT HOURS]
CLOs:
[CLOS]
Assessment anchors: [ASSESSMENTS]
PLOs (if any): [PLOS]

For each week give: topic, learning outcome, beginner activity, assessment evidence.
Check workload and accessibility at a high level.
Do not invent required readings or institutional rules.
Write every week. A word cap applies per week, not to the whole outline.`,
    wordLimitScope: "each",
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
    template: `Act as an assessment specialist who writes outcomes that can actually be observed and graded.

Rewrite these goals as observable learning outcomes.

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
    template: `Act as an experienced marker who gives specific, evidence-anchored feedback a student can act on.

Using the published rubric and this authorized anonymized extract, identify:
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
    optional: ["TONE"],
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
    template: `Act as an academic integrity adviser who redesigns tasks so they measure thinking, not retrieval.

Review this proposed assessment for:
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
    template: `Act as a process documentation specialist who writes steps a new hire can follow unsupervised.

Using only the supplied approved procedure, create a draft SOP with:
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
    template: `Act as a spreadsheet engineer who writes formulas that fail loudly rather than silently returning wrong numbers.

Using this table schema, suggest a spreadsheet formula for [CELL].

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
    template: `Act as a data analyst who separates what the numbers show from what they merely suggest.

Analyze this table.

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
    template: `Act as a data protection practitioner who minimises data first and keeps only what the teaching case needs.

Transform this authorized dataset into a minimal teaching sample:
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
    template: `Act as a developmental editor who improves clarity and rhythm without changing meaning or inventing claims.

Rewrite the text below.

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
    optional: ["LENGTH RULE", "TONE"],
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
    template: `Act as a consultant who refuses to start work before the brief is complete, and asks the questions that actually change the output.

Before making [DELIVERABLE], ask me [QUESTION COUNT] questions about:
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
    template: `Act as a content strategist who structures articles around reader intent rather than keyword density.

Create a blog outline.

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
    optional: ["LENGTH"],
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
    template: `Act as a technical SEO who writes metadata that matches search intent and survives SERP truncation.

Draft SEO metadata.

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
    template: `Act as a product copywriter who sells with specifics and never overstates what the product does.

Write a product description.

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
    optional: ["LENGTH", "TONE"],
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
    template: `Act as a social copywriter who writes natively for each feed instead of reusing one caption everywhere.

Write social captions.

Platform: [PLATFORM]
Topic: [TOPIC]
Audience: [AUDIENCE]
Voice: [VOICE]
CTA: [CTA]
Facts allowed: [FACTS]
Count: [COUNT] variants
Length limit: [LIMIT]

Platform briefs — only the platforms I selected:
${whenBlocks(PLATFORM_LIMITS.multi)}
Hashtag rule: [HASHTAG RULE]
Link to include: [LINK]

For each platform I listed, return one block:
CAPTION — finished copy, ready to paste.
HOOK — the opening line before that platform's cut.
HASHTAGS — in that platform's convention, or "none".
LINK PLACEMENT — where the URL goes, with it written out in full, or "no link supplied".
ALT TEXT — where the platform supports it, describing only the facts above, or "not supported".
COUNT — characters used versus the limit.

Hard rules:
- Write only for the platforms I listed.
- If a length limit is set above and it conflicts with a platform brief, follow the platform brief.
- Write [LINK] verbatim for every platform, in the place that platform's brief requires. Never shorten or drop it.
- Never reuse a sentence across platforms, and never invent metrics or urgency.`,
    wordLimitScope: "each",
    defaults: {
      PLATFORM: "LinkedIn",
      TOPIC: "shipping a free browser QR code generator",
      AUDIENCE: "builders and marketers",
      VOICE: "direct, helpful, no hype",
      CTA: "try the free tool",
      FACTS: "runs locally in the browser; PNG download; no signup",
      COUNT: "5",
      LIMIT: "",
      "HASHTAG RULE": "platform-appropriate only: 3–5 on LinkedIn and Instagram, none on X",
      LINK: "tools.ibrahimwali.com",
    },
    optional: ["LIMIT", "LINK", "HASHTAG RULE"],
    howTo: [
      "Tick only the platforms you will post on — other briefs are left out.",
      "List allowed facts, and paste the exact URL if the caption should carry one.",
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
    template: `Act as a PR editor who writes to AP-style discipline and will not publish an unverified quote.

Draft a press release using only these facts.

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
    template: `Act as a talent partner who writes roles that attract the right candidates and deter the wrong ones.

Write a job description.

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
    template: `Act as a career coach who makes a specific case for one role rather than a generic letter.

Draft a cover letter.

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
    optional: ["LENGTH", "TONE"],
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
    template: `Act as a resume editor who converts duties into evidence of impact without inflating anything.

Rewrite these resume bullets.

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
    optional: ["TONE"],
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
    template: `Act as a staff engineer reviewing a pull request: correctness first, then risk, then style.

Review this code as a senior engineer.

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
    template: `Act as a test engineer who targets behaviour and edge cases rather than chasing coverage numbers.

Write unit tests.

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
    template: `Act as an engineer who explains regular expressions clearly and warns about catastrophic backtracking.

Help with a regular expression.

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
    template: `Act as a database engineer who writes correct, readable SQL and states the assumptions behind every join.

Write SQL for this question.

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
    template: `Act as a technical writer who documents only the endpoints and fields you were given, exactly as specified.

Draft API documentation.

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
    template: `Act as a QA engineer who writes reports a developer can reproduce on the first try.

Rewrite these notes into a bug report.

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
    template: `Act as a product manager who writes testable acceptance criteria instead of aspirations.

Write a user story.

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
    template: `Act as a market analyst who distinguishes verified facts from positioning claims.

Create a competitive comparison.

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
    template: `Act as a strategy consultant who keeps a SWOT specific, evidence-based, and decision-oriented.

Create a SWOT analysis.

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
    template: `Act as a senior support agent who resolves the issue and never promises what policy does not allow.

Draft a customer support reply.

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
    fields: {
      CHANNEL: {
        kind: "combobox",
        options: ["email", "live chat", "phone", "social comment"],
      },
    },
    defaults: {
      CHANNEL: "email",
      ISSUE: "image compressor preview looks blank on Safari",
      STEPS:
        "confirm file type; try smaller image; hard refresh; share browser version",
      POLICY: "no paid plans; best-effort free tool; no SLA",
      TONE: "warm and precise",
      ESCALATION: "reply with browser version and a non-sensitive sample description",
    },
    optional: ["TONE"],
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
    template: `Act as a support content lead who answers the questions people actually ask, in their words.

Generate an FAQ.

Product: [PRODUCT]
Audience: [AUDIENCE]
Facts you may use: [FACTS]
Number of Q&A pairs: [COUNT]
Tone: [TONE]

Each answer must be accurate to the facts.
If a common question cannot be answered from facts, include it with answer [TO CONFIRM].
Do not invent pricing tiers or security certifications.
Write every pair in full. A word cap applies per answer, not to the whole FAQ.`,
    wordLimitScope: "each",
    defaults: {
      PRODUCT: "Ibrahim Tools",
      AUDIENCE: "first-time visitors",
      FACTS:
        "free browser tools; local processing; optional consent analytics; guides for each tool; AI prompts open external assistants",
      COUNT: "8",
      TONE: "plain and reassuring",
    },
    optional: ["TONE"],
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
    template: `Act as a newsletter editor who earns the next open with one genuinely useful idea.

Draft a newsletter issue.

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
    optional: ["LENGTH", "TONE"],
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
    template: `Act as a professional translator who adapts tone and idiom for the target locale instead of translating word by word.

Translate and adapt the text.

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
    optional: ["TONE"],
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
    template: `Act as an executive briefer who keeps every claim traceable to the source.

Summarize the source for [AUDIENCE].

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
    optional: ["LENGTH"],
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
    template: `Act as a project manager who extracts only commitments that were actually made.

Extract decisions, actions, owners, and due dates into a table.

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
    template: `Act as a research lead who separates established evidence from open questions and names the gaps.

Create a research brief.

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
    template: `Act as a pitch coach who builds a narrative investors can follow without a voiceover.

Outline a pitch deck.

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
Mark gaps [TO CONFIRM].
Write every slide. A word cap applies per slide, not to the deck.`,
    wordLimitScope: "each",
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
    template: `Act as a conversion copywriter who leads with the specific outcome and removes every unearned claim.

Write landing page copy.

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
    optional: ["TONE"],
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
    template: `Act as a performance marketer who writes ad variants that fit the platform's limits and ad policies.

Write ad copy variants.

Channel: [CHANNEL]
Offer: [OFFER]
Angle: [ANGLE]
Audience: [AUDIENCE]
Must include: [MUST INCLUDE]
Must avoid: [MUST AVOID]
Count: [COUNT]
Channel limits for the channel I selected:
${whenBlocks(AD_CHANNEL_LIMITS, "CHANNEL")}
My stricter length override, if I set one: [LIMITS]

Return primary texts, headlines, and descriptions that fit the channel limit above.
Write every variant out in full — do not stop after a pattern and say "repeat".
Do not invent discounts, guarantees, or medical claims.
If I named a channel with no limit above, use its current ad spec and say so in one line.`,
    fields: {
      CHANNEL: {
        kind: "combobox",
        options: [
          "Google Search RSA",
          "Meta feed",
          "LinkedIn ads",
          "X ads",
        ],
      },
    },
    defaults: {
      CHANNEL: "Google Search RSA",
      OFFER: "free AI prompt tools with open-in-ChatGPT buttons",
      ANGLE: "stop rewriting the same prompt from scratch",
      AUDIENCE: "marketers and builders",
      "MUST INCLUDE": "free",
      "MUST AVOID": "guaranteed ranking, “best AI”, fake urgency",
      COUNT: "8 headlines, 4 descriptions",
      LIMITS: "",
    },
    optional: ["LIMITS"],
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
    template: `Act as a brand strategist who defines voice through concrete do-and-do-not examples.

Create a brand voice guide.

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
    template: `Act as a hiring manager who asks job-relevant, legally safe questions with clear scoring signals.

Generate interview questions.

Role: [ROLE]
Level: [LEVEL]
Competencies: [COMPETENCIES]
Format mix: [MIX]
Count: [COUNT]

For each question include: what good answers show, a follow-up, and a red flag.
Avoid trivia that does not predict job performance.
Do not invent company confidential scenarios.
Write every question in full. A word cap applies per question, not to the whole set, so do not drop questions to save words.`,
    wordLimitScope: "each",
    fields: {
      MIX: {
        kind: "multiselect",
        options: [
          "behavioral",
          "practical scenario",
          "technical",
          "collaboration",
          "case study",
        ],
        allowCustom: true,
      },
    },
    defaults: {
      ROLE: "full-stack engineer",
      LEVEL: "mid",
      COMPETENCIES: "TypeScript, system design judgment, communication, ownership",
      MIX: "behavioral, practical scenario, collaboration",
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
    template: `Act as an HR partner who writes reviews grounded in observed behaviour, not personality.

Draft a performance review.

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
    optional: ["TONE"],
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
    template: `Act as a policy writer who keeps rules unambiguous, enforceable, and free of invented obligations.

Draft a policy using only these rules and facts.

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
    template: `Act as a risk manager who names real likelihood, impact, and the owner of each mitigation.

Create a risk assessment.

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
    template: `Act as a systems architect who produces valid Mermaid syntax that renders on the first attempt.

Create a Mermaid diagram.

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
    fields: {
      TYPE: {
        kind: "select",
        options: [
          "flowchart TD",
          "sequenceDiagram",
          "classDiagram",
          "stateDiagram-v2",
          "erDiagram",
          "gantt",
        ],
      },
    },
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
    template: `Act as a video writer who earns attention in the first ten seconds and keeps it with pace.

Write a video script.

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
    optional: ["LENGTH", "TONE"],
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
    template: `Act as a podcast producer who writes show notes that are accurate to the audio and useful on their own.

Create podcast show notes.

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
    template: `Act as an assessment writer who builds plausible distractors and avoids trick questions.

Create a quiz.

Topic: [TOPIC]
Level: [LEVEL]
Question count: [COUNT]
Format: [FORMAT]
Learning outcome: [OUTCOME]

For each item provide: question, options (if MCQ), correct answer, brief rationale, common misconception distractor note.
Do not use copyrighted exam banks.
Keep language accessible.
Write every question in full, including its answer and rationale. Do not stop early to save words.`,
    wordLimitScope: "each",
    fields: {
      FORMAT: {
        kind: "select",
        options: ["multiple choice", "short answer", "true or false", "mixed"],
      },
    },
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
    template: `Act as a study coach who structures notes for recall rather than for re-reading.

Create study notes from the source.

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
    template: `Act as a prompt artist who controls style, lighting, and composition deliberately rather than stacking keywords.

Stylized image prompt.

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
    template: `Act as a fact-checker who rates each claim and refuses to invent a source.

Fact-check these claims.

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
    template: `Act as a plain-language and accessibility editor who simplifies without losing required meaning.

Rewrite for accessibility and plain language.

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
    template: `Act as a contracts analyst who explains clauses plainly and never pretends to give legal advice.

Explain this clause in plain English.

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
    template: `Act as an operating-cadence coach who writes measurable key results, not restated tasks.

Draft OKRs.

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
    template: `Act as a retrospective facilitator who surfaces systemic causes without blaming individuals.

Facilitate a sprint retrospective.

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
    template: `Act as a people-ops lead who sequences onboarding by access, context, then contribution.

Create an onboarding checklist.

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
    template: `Act as a recruiter who makes an offer feel clear, fair, and easy to accept or question.

Draft an offer / opportunity email.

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
    optional: ["TONE"],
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
    template: `Act as a financial analyst who explains variance causes and never recalculates numbers you were not given.

Analyze budget vs actual.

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
    template: `Act as an accounts-receivable specialist who stays firm, factual, and relationship-safe.

Draft an invoice payment reminder.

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
    optional: ["TONE"],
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
    template: `Act as a finance operations reviewer who flags policy risk rather than approving anything.

Turn these expense notes into a report draft.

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
    template: `Act as a finance partner who reports cash position honestly, including what is unknown.

Summarize cash flow from these facts only.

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
    template: `Act as a pricing strategist who tests willingness-to-pay logic instead of guessing numbers.

Help analyze pricing options.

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
    template: `Act as a financial model reviewer who hunts for the assumption that breaks the forecast.

Audit the assumptions in this financial model description.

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
    template: `Act as a seller who earns a reply by being specific about the prospect's situation.

Draft sales outreach.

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
Do not send.
Write all 3 variants in full.`,
    wordLimitScope: "each",
    fields: {
      CHANNEL: {
        kind: "combobox",
        options: ["email", "LinkedIn message", "cold call"],
      },
    },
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
    optional: ["LENGTH", "TONE"],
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
    template: `Act as a sales lead who plans questions that qualify honestly rather than pitch early.

Create a discovery call plan.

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
    template: `Act as a solutions consultant who writes proposals tied to stated outcomes and real scope.

Draft a sales proposal outline.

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
    template: `Act as a sales coach who answers objections with evidence and acknowledges real trade-offs.

Prepare objection responses.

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
    optional: ["TONE"],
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
    template: `Act as a delivery lead who reports status plainly, including bad news, with owners and dates.

Create a project status update.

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
    template: `Act as a procurement analyst who compares vendors on stated requirements, not marketing copy.

Compare vendors for a buying decision.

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
    template: `Act as an operations engineer who writes runbooks usable at 3am under pressure.

Draft an operations runbook.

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
    template: `Act as a senior product designer who critiques against usability principles and names the fix.

Critique this UX flow.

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
    template: `Act as a user researcher who asks non-leading questions about past behaviour, not future intent.

Create a user interview guide.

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
    template: `Act as a UX writer who removes ambiguity in the fewest words the interface allows.

Write UX microcopy.

UI surface: [UI SURFACE]
State: [SCENARIO]
User goal: [GOAL]
Voice: [VOICE]
Constraints: [CONSTRAINTS]
Must include: [MUST INCLUDE]

Return 5 options for: headline, body (1–2 sentences), primary button, secondary button.
Do not blame the user.
Keep legal/privacy meaning accurate.`,
    defaults: {
      "UI SURFACE": "AI prompt workspace",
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
    template: `Act as a legal operations analyst who prepares questions for counsel and never gives legal advice.

Create an NDA review checklist for counsel.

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
    template: `Act as a facilitator who designs agendas around decisions and respects the clock.

Create a meeting agenda.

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
    optional: ["TONE"],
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
    template: `Act as a grant writer who builds a narrative on verifiable evidence and nothing else.

Outline a grant application narrative.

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
  {
    slug: "ai-linkedin-post-prompt",
    shortName: "AI LinkedIn Post Prompt",
    tagline:
      "Write a LinkedIn post with a scroll-stopping hook, skimmable body, and credible CTA.",
    description:
      "Free AI LinkedIn post prompt. Add your topic, facts, and goal, then open a LinkedIn-native draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai linkedin post prompt, linkedin content chatgpt, linkedin hook generator prompt, professional post prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-carousel-slides-prompt",
      "ai-hashtag-strategy-prompt",
      "ai-social-captions-prompt",
    ],
    template: `Act as a LinkedIn content strategist who writes for working professionals and has studied what earns saves and comments rather than empty likes.

Write one LinkedIn post.

Topic: [TOPIC]
What I actually know / facts I can prove: [FACTS]
Audience: [AUDIENCE]
Post goal: [POST GOAL]
My point of view: [POV]
Format: [FORMAT]
Call to action: [CTA]
${PLATFORM_LIMITS.linkedin}
Hashtag rule: [HASHTAG RULE]
Emoji rule: [EMOJI RULE]
Link to include (place it in the first comment, not the body): [LINK]

Deliver, in this order:
1. Three hook options — each a single line under 210 characters that works before the "see more" cut.
2. The recommended post, fully formatted with short lines and deliberate white space.
3. A one-line reason the chosen hook beats the other two.
4. A first comment I can pin (context, link, or a question that invites replies).

Hard rules:
- One idea per post. Cut every sentence that does not serve the post goal above.
- Write [LINK] into the first comment exactly as given, and reference it in the post as "link in the first comment". Never shorten, paraphrase, or drop it.
- No engagement bait ("agree?", "thoughts?" as the only CTA), no humble-bragging, no invented client stories or metrics.
- Write at a human cadence: vary sentence length, avoid three-word-line gimmick formatting throughout.
- Never claim results that are not in the facts above.`,
    defaults: {
      TOPIC: "why we moved our tool prompts to editable placeholders",
      FACTS:
        "shipped 90+ prompt pages; each has editable [placeholders]; opens in ChatGPT/Claude/Grok; no signup",
      AUDIENCE: "content leads, educators, and ops managers who already use AI weekly",
      "POST GOAL": "get the right people to try one prompt today",
      POV: "prompt libraries fail when they are copy-paste text instead of editable templates",
      FORMAT: "short text post with a 3-line hook and a compact list",
      CTA: "reply with the task you repeat most and I will share the matching prompt",
      "HASHTAG RULE": "3 relevant hashtags at the end, no generic #motivation",
      "EMOJI RULE": "none, or one at most",
      LINK: "",
    },
    optional: ["HASHTAG RULE", "EMOJI RULE", "LINK", "CTA"],
    howTo: [
      "Describe the topic and the facts you can actually prove.",
      "Set the post goal and your point of view — this is what makes it yours.",
      "Leave hashtag, emoji, or link fields blank to remove them from the prompt.",
      "Open in your assistant, then post from LinkedIn after editing the voice.",
    ],
    faqs: [
      ...sharedFaqs("LinkedIn post prompt"),
      faq(
        "Why does it put the link in the first comment?",
        "Outbound links in the body historically suppress reach. The prompt asks for a pinned first comment instead, so you keep the click without fighting the feed.",
      ),
      faq(
        "Will it invent results to make the post look impressive?",
        "No. It can only use the facts you paste. Anything else must be marked [TO CONFIRM].",
      ),
    ],
    benefits: [
      "Three hooks tested against the “see more” cut",
      "Pinned first-comment plan for links",
      "No engagement bait or invented metrics",
    ],
    guide: [
      "Write LinkedIn posts that earn the second line",
      "On LinkedIn the first ~210 characters decide everything: the rest of your post is hidden behind “see more”. This prompt forces three competing hooks, a skimmable body, and a CTA tied to a real goal instead of generic “thoughts?” bait.",
      "Paste only facts you can prove, state your point of view, and set the goal. Leave hashtag, emoji, and link fields blank if you do not want them — those lines are removed from the prompt entirely. Open the result in your assistant, then rewrite one or two lines in your own voice before posting.",
      "Check that no metric appeared that you did not supply, that the hook makes sense alone, and that the CTA matches what you can actually deliver. Platform behaviour changes; treat the formatting advice as a strong default, not a guarantee.",
    ],
  },
  {
    slug: "ai-x-post-prompt",
    shortName: "AI X (Twitter) Post Prompt",
    tagline:
      "Draft a standalone X post or a tight thread that survives the 280-character limit.",
    description:
      "Free AI X / Twitter post prompt. Set topic, angle, and format, then open single posts or a thread in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai x post prompt, twitter thread chatgpt, tweet generator prompt, x content prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-linkedin-post-prompt",
      "ai-hashtag-strategy-prompt",
      "character-counter",
    ],
    template: `Act as an X (Twitter) writer known for compression: you make one sharp point per post and never pad to fill characters.

Write [FORMAT] about this.

Topic: [TOPIC]
Facts I can prove: [FACTS]
Angle / contrarian take: [POV]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Voice: [VOICE]
${PLATFORM_LIMITS.x}
Hashtag rule: [HASHTAG RULE]
Link to include (put it in a reply, not the hook): [LINK]

Deliver:
1. Five standalone post options, each under 280 characters, each strong enough to work with no thread attached.
2. If a thread is requested: a 5–9 post thread where post 1 earns the expansion and every later post delivers one concrete idea.
3. A character count in parentheses after each post.
4. One reply-post suggestion for the link or source.

Hard rules:
- Never exceed 280 characters per post. Count before you answer; if a post is over, rewrite it shorter.
- A word cap applies to each post, not to the whole set. Do not drop posts to save words.
- Write [LINK] into the reply post exactly as given. Never shorten, paraphrase, or drop it, and keep it out of the hook.
- No thread-bait ("a 🧵 you cannot miss"), no fake stats, no stacked hashtags.
- Cut hedging words: very, really, just, actually, basically.
- One idea per post. If two ideas fit, split them.`,
    wordLimitScope: "each",
    defaults: {
      FORMAT: "a 7-post thread plus 5 standalone options",
      TOPIC: "editable AI prompt templates beat saved chat history",
      FACTS:
        "90+ prompts with editable placeholders; one click opens ChatGPT, Claude, Grok, or Perplexity; free, no signup",
      POV: "most people re-type the same prompt weekly because their library is plain text",
      AUDIENCE: "builders, marketers, and teachers who use AI daily",
      "POST GOAL": "drive qualified clicks to try one prompt",
      VOICE: "direct, specific, slightly dry — no hype",
      "HASHTAG RULE": "",
      LINK: "tools.ibrahimwali.com/category/ai",
    },
    optional: ["HASHTAG RULE", "LINK", "VOICE"],
    howTo: [
      "Pick single posts, a thread, or both in Format.",
      "Add your angle — X rewards a specific take over a summary.",
      "Leave hashtags blank to drop that rule from the prompt.",
      "Open in your assistant, verify character counts, then post.",
    ],
    faqs: [
      ...sharedFaqs("X post prompt"),
      faq(
        "Does it respect the 280-character limit?",
        "It is instructed to count and rewrite anything over 280, and to print the count after each post so you can verify. Always spot-check — models miscount occasionally.",
      ),
      faq(
        "Why keep links out of the first post?",
        "Link-free hooks typically travel further, so the prompt moves the link into a reply. Test both for your account.",
      ),
    ],
    benefits: [
      "Character counts printed per post",
      "Thread that works post-by-post",
      "No thread-bait or hashtag stacking",
    ],
    guide: [
      "Compression is the whole skill on X",
      "X punishes padding. A good post makes one point that can be quoted on its own, and a good thread is a sequence of those posts rather than one essay chopped into pieces. This prompt asks for standalone options first, then a thread where post one earns the expansion.",
      "Give it a real angle, not a topic summary. Fill the facts you can prove and leave hashtags blank if you do not use them — that line disappears from the prompt. Open in your assistant and check the printed character counts before posting.",
      "Verify counts yourself with the character counter tool, confirm no statistic appeared that you did not provide, and keep the link in a reply if reach matters more than immediate clicks.",
    ],
  },
  {
    slug: "ai-instagram-caption-prompt",
    shortName: "AI Instagram Caption Prompt",
    tagline:
      "Write Instagram captions with a first-line hook, alt text, and a clean hashtag split.",
    description:
      "Free AI Instagram caption prompt. Describe the post and goal, then open captions, alt text, and hashtags in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai instagram caption prompt, instagram content chatgpt, reels caption prompt, hashtag caption generator",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-reels-script-prompt",
      "ai-hashtag-strategy-prompt",
      "ai-image-generation-prompt",
    ],
    template: `Act as an Instagram content strategist who writes captions that earn saves and shares, not just passive likes.

Write captions for this post.

Post type: [FORMAT]
Topic: [TOPIC]
What is visible in the image or video: [VISUAL]
Facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Voice: [VOICE]
Call to action: [CTA]
${PLATFORM_LIMITS.instagram}
Hashtag rule: [HASHTAG RULE]
Emoji rule: [EMOJI RULE]
Link (not clickable in the caption — name the bio-link text and put the URL in the first comment): [LINK]

Deliver:
1. Three caption options. For each: a first line under 125 characters that works before the "more" cut, then the body in short lines.
2. Alt text for accessibility (describe what is actually visible, under 125 characters, no keyword stuffing).
3. Hashtags split into: 3–5 placed in the caption, and the rest for the first comment, grouped as broad / niche / community.
4. One "save-worthy" angle: why someone would keep this post rather than scroll past.

Hard rules:
- Caption stays under 2,200 characters.
- No banned or spam-flagged hashtag patterns, no #followforfollow reciprocity bait.
- Never describe anything that is not in the visual description above; alt text must match the real image.
- No invented testimonials, prices, or results.
- Write [LINK] in the first comment exactly as given, and say "link in bio" in the caption. Never shorten or drop it.`,
    wordLimitScope: "each",
    fields: {
      FORMAT: {
        kind: "select",
        options: ["single image", "carousel", "Reel", "Story"],
      },
    },
    defaults: {
      FORMAT: "carousel",
      TOPIC: "three AI prompts that save a content team an hour a week",
      VISUAL:
        "clean text slides on paper-coloured background with one screenshot of the prompt editor",
      FACTS: "prompts have editable placeholders; free; open in ChatGPT, Claude, or Grok",
      AUDIENCE: "social media managers and solo creators",
      "POST GOAL": "saves and profile visits",
      VOICE: "warm, practical, no guru energy",
      CTA: "save this and try the first prompt tonight",
      "HASHTAG RULE": "max 12 total, relevant to AI tools and content workflow",
      "EMOJI RULE": "sparingly, only to separate sections",
      LINK: "tools.ibrahimwali.com/category/ai",
    },
    optional: ["HASHTAG RULE", "EMOJI RULE", "CTA", "VOICE", "LINK"],
    howTo: [
      "Describe the post type and what is actually visible.",
      "Set the goal — saves, comments, or profile visits change the caption.",
      "Blank out hashtag or emoji rules to drop them from the prompt.",
      "Open in your assistant, then paste into Instagram with the alt text.",
    ],
    faqs: [
      ...sharedFaqs("Instagram caption prompt"),
      faq(
        "Why does it ask what is in the image?",
        "So the caption and alt text describe the real asset. Without it, models invent visual details and the accessibility text becomes wrong.",
      ),
      faq(
        "Should hashtags go in the caption or the first comment?",
        "The prompt splits them: a few in the caption for context, the rest in a comment to keep the caption readable. Both placements are indexed.",
      ),
    ],
    benefits: [
      "First line written for the 125-character cut",
      "Real alt text for accessibility",
      "Tiered hashtags: broad, niche, community",
    ],
    guide: [
      "Captions are read one line at a time",
      "Instagram hides everything after roughly 125 characters, so the first line is the whole pitch. Saves and shares also matter more than likes for reach, which changes what a caption should do: it should give someone a reason to keep the post.",
      "Describe what is genuinely visible so the caption and alt text stay honest, then set a single goal. Leave emoji or hashtag rules blank to remove them. Open the prompt in your assistant, then add the alt text in Instagram's accessibility field rather than the caption.",
      "Check the alt text against the actual image, keep the caption under 2,200 characters, and avoid recycled hashtag blocks across every post.",
    ],
  },
  {
    slug: "ai-facebook-post-prompt",
    shortName: "AI Facebook Post Prompt",
    tagline:
      "Write Facebook Page or Group posts tuned for short-form engagement and link previews.",
    description:
      "Free AI Facebook post prompt. Set topic, audience, and goal, then open Page or Group-ready drafts in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai facebook post prompt, facebook page content chatgpt, facebook group post prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-social-captions-prompt",
      "ai-community-reply-prompt",
      "ai-ad-copy-prompt",
    ],
    template: `Act as a Facebook community manager who writes for a mixed, non-expert audience and knows that short posts usually outperform long ones here.

Write a Facebook post.

Surface: [SURFACE]
Topic: [TOPIC]
Facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Voice: [VOICE]
Call to action: [CTA]
${PLATFORM_LIMITS.facebook}
Link to include: [LINK]
Emoji rule: [EMOJI RULE]

Deliver:
1. One short version (roughly 40–80 characters of body copy) for maximum engagement.
2. One medium version (2–4 short paragraphs) for when context matters.
3. A link-preview pairing: suggested headline and one-line description for the shared page.
4. Two conversation starters a page admin can post as the first comment.

Hard rules:
- Plain language, no industry jargon, no assumed prior knowledge.
- Write [LINK] into the body of both versions exactly as given. Never shorten, paraphrase, or drop it.
- No clickbait, no "share to win" mechanics, no invented offers or deadlines.
- If the surface above is a Group, respect community norms: helpful first, promotion last or absent.
- Every factual claim must come from the facts above.`,
    defaults: {
      SURFACE: "business Page",
      TOPIC: "free browser tools that do not upload your files",
      FACTS:
        "image compressor, QR generator, and AI prompts run in the browser; no account required",
      AUDIENCE: "small business owners and freelancers, mixed technical comfort",
      "POST GOAL": "clicks to the tools page and saves",
      VOICE: "friendly, plain, trustworthy",
      CTA: "try the compressor before your next upload",
      LINK: "tools.ibrahimwali.com",
      "EMOJI RULE": "one or two, friendly not childish",
    },
    optional: ["LINK", "EMOJI RULE", "CTA", "VOICE"],
    howTo: [
      "Choose Page or Group — the tone and promotion rules differ.",
      "Add plain-language facts your audience will understand.",
      "Open in your assistant and pick the short or medium version.",
      "Post from Facebook and pin a conversation starter as the first comment.",
    ],
    faqs: [
      ...sharedFaqs("Facebook post prompt"),
      faq(
        "Why two lengths?",
        "Short posts usually win on engagement, but some announcements genuinely need context. You get both and can choose per post.",
      ),
      faq(
        "Can I use this for Groups?",
        "Yes — set Surface to Group. The prompt then puts helpfulness first and keeps promotion minimal, which is what most group rules require.",
      ),
    ],
    benefits: [
      "Short and medium versions in one pass",
      "Link preview headline included",
      "Group-safe promotion rules",
    ],
    guide: [
      "Facebook rewards plain language and short posts",
      "Facebook audiences are broad and mixed. Jargon and long setups lose them, and short posts tend to outperform essays. Links also need a preview headline that makes sense on its own.",
      "Set the surface, because a Page announcement and a Group contribution follow different rules. Fill plain-language facts, leave the link or emoji fields blank if unused, then open in your assistant.",
      "Verify any offer or date against your real plans, keep promotional language out of Group posts unless the rules allow it, and test which length performs for your page.",
    ],
  },
  {
    slug: "ai-multi-platform-post-prompt",
    shortName: "AI Multi-Platform Post Prompt",
    tagline:
      "One topic, native versions for every platform you select — not copy-paste duplicates.",
    description:
      "Free multi-platform social post prompt. Enter your topic and pick platforms, then open tailored LinkedIn, X, Instagram, Facebook, TikTok, and more in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai social media post prompt, multi platform content prompt, repurpose content chatgpt, cross posting prompt",
    related: [
      "ai-linkedin-post-prompt",
      "ai-x-post-prompt",
      "ai-instagram-caption-prompt",
      "ai-content-calendar-prompt",
    ],
    template: `Act as a social media lead who writes natively for each platform. You never paste one text everywhere; you rebuild the idea for how each feed reads, and you hand over copy that ships without edits.

Create ready-to-publish, platform-native posts from one idea.

Platforms to write for: [PLATFORM]
Topic: [TOPIC]
Context and facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
My point of view: [POV]
Voice: [VOICE]
Call to action: [CTA]
Link to include: [LINK]
Hashtag rule: [HASHTAG RULE]
Emoji rule: [EMOJI RULE]

Platform briefs for the platforms I selected:
${whenBlocks(PLATFORM_LIMITS.multi)}
These limits change; flag any you believe has moved rather than ignoring it.

For each platform I listed, return one block with exactly these labelled parts:

## <Platform name>
POST — finished copy, ready to paste: no bracketed gaps and no notes to me inside the text.
HOOK — the opening line exactly as it appears before that platform's visible-text cut.
HASHTAGS — in that platform's convention, or "none — not rewarded here".
LINK PLACEMENT — body, first comment, reply, bio link, or pin destination, with the full URL written out.
FIRST COMMENT / REPLY — the exact text to post there, or "not needed".
ASSET — the image, carousel, or video to pair with it, described well enough to brief a designer, plus alt text where supported.
COUNT — characters used versus the limit, like "1,180 / 3,000".

Hard rules:
- Write only for the platforms I listed; ignore every other platform.
- If a platform I listed has no brief above, use its current best practice and say so in one line.
- Every POST must be publishable as-is. If a fact is missing, write [TO CONFIRM] in the post and repeat it under "Not verified"; never leave an instruction to me in the copy.
- Write [LINK] verbatim and in full for every platform, in whichever of POST, FIRST COMMENT / REPLY, or LINK PLACEMENT that platform's convention requires. Never shorten, paraphrase, or drop it.
- Never invent a URL: if no link is given above, write "no link supplied" under LINK PLACEMENT.
- Match the depth this audience needs. Short-form guidance is a ceiling, not a target: for a professional, financial, or technical audience write the full contextual version, never a single line.
- Never reuse a sentence across platforms. A different reading pattern means different writing.
- Respect each character limit: count before answering and rewrite anything that overruns.
- Keep one consistent claim set across platforms; only the facts above may be stated.`,
    wordLimitScope: "each",
    defaults: {
      PLATFORM: "LinkedIn, X (Twitter), Instagram, Facebook",
      TOPIC: "launching 90+ editable AI prompt pages with one-click open in ChatGPT, Claude, and Grok",
      FACTS:
        "every prompt has editable [placeholders]; tagged by audience such as Finance, Teachers, SEO; free with no signup; editing stays in the browser until you open an assistant",
      AUDIENCE: "content teams, educators, developers, and operators who use AI weekly",
      "POST GOAL": "qualified clicks and saves, not vanity reach",
      POV: "a prompt library only works when it is editable and tagged for a real job",
      VOICE: "practical, specific, no hype",
      CTA: "open the prompt that matches the task you repeat most",
      LINK: "tools.ibrahimwali.com/category/ai",
      "HASHTAG RULE": "platform-appropriate only: a few on LinkedIn and Instagram, none on X",
      "EMOJI RULE": "minimal; none on LinkedIn and X",
    },
    optional: ["LINK", "HASHTAG RULE", "EMOJI RULE", "CTA", "VOICE", "POV"],
    howTo: [
      "Tick the platforms you publish on — only their briefs are added to the prompt.",
      "Add the topic plus the facts and point of view you can stand behind.",
      "Paste the exact URL in the link field so it appears in every platform's output.",
      "Open in your assistant, then schedule each native version separately.",
    ],
    faqs: [
      ...sharedFaqs("multi-platform post prompt"),
      faq(
        "How is this different from copy-pasting one post everywhere?",
        "The prompt carries a brief for each platform — visible-character cuts, length limits, hashtag conventions, and where links belong — and forbids reusing the same sentences across feeds.",
      ),
      faq(
        "Can I select just two platforms?",
        "Yes. The platform field is a multi-select, and only the briefs for the platforms you tick are added to the prompt. Pick LinkedIn and X and the prompt contains those two briefs and nothing else.",
      ),
      faq(
        "Why was my link missing from the generated posts?",
        "Older versions only listed the link as context. The prompt now requires the exact URL to appear verbatim for every platform — in the post body, the first comment, or as the named destination — and forbids inventing one when the field is blank.",
      ),
      faq(
        "Why did my Facebook post come back as one short line?",
        "Short Facebook posts win for consumer topics, which older wording treated as a target. The brief now calls that a ceiling for casual audiences and asks for 600–1,200 characters in short paragraphs when the audience is professional, financial, or technical.",
      ),
      faq(
        "Are the platform limits guaranteed current?",
        "No. Platforms change rules often. The prompt asks the model to flag any limit it believes has changed, and you should verify anything critical.",
      ),
    ],
    benefits: [
      "Only your selected platforms get briefs",
      "Publishable copy with link placement per feed",
      "Character counts against each platform limit",
    ],
    guide: [
      "Repurposing is rewriting, not reposting",
      "The same idea needs different shapes: LinkedIn hides text after roughly 210 characters, X caps posts at 280, Instagram cuts at about 125, Reddit punishes promotion, and Pinterest indexes keywords rather than hashtags. Pasting one block everywhere guarantees it underperforms on at least three of them.",
      "Tick only the platforms you publish on — the prompt drops every other brief, so the model is never told about TikTok when you asked for LinkedIn. Give one consistent claim set, state your point of view, and paste the exact URL so each platform gets the link in the right place.",
      "Confirm the counts, make sure claims stayed identical across platforms, and treat the built-in limits as strong defaults rather than permanent facts — platforms change these regularly.",
    ],
  },
  {
    slug: "ai-reels-script-prompt",
    shortName: "AI Reels & Shorts Script Prompt",
    tagline:
      "Script vertical video with a 2-second hook, on-screen text, and a clean payoff.",
    description:
      "Free AI Reels and Shorts script prompt. Set topic and length, then open a shot-by-shot vertical video script in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai reels script prompt, youtube shorts script chatgpt, tiktok script prompt, vertical video script",
    related: [
      "ai-tiktok-script-prompt",
      "ai-instagram-caption-prompt",
      "ai-video-script-prompt",
      "ai-multi-platform-post-prompt",
    ],
    template: `Act as a short-form video writer. You know the first two seconds decide whether anything else gets watched, and that retention comes from pace and payoff, not from intros.

Write a vertical video script.

Platform: [PLATFORM]
Length: [DURATION] seconds
Topic: [TOPIC]
Facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
What I can actually film or screen-record: [VISUAL]
Voice: [VOICE]
Call to action: [CTA]
Link to include: [LINK]
${PLATFORM_LIMITS.shortVideo}

Packaging for the platforms I selected — the script is shared, the caption is not:
${whenBlocks(PLATFORM_LIMITS.reelsBy)}

Deliver a table with one row per beat: Timecode | Spoken line | On-screen text | Shot / b-roll.
Then add:
1. Three hook options for seconds 0–2, each visual as well as verbal.
2. A retention note: where viewers are most likely to drop and what keeps them.
3. For each platform I listed, its own caption or title following the packaging note above. Do not reuse one caption across platforms.
4. A loop or payoff line for the final second.

Hard rules:
- No "hey guys, welcome back" intro. Start at the value.
- Spoken lines must be sayable in one breath; keep on-screen text under 8 words per card.
- Total spoken words must fit the stated length at roughly 2.5 words per second — count and adjust.
- No invented statistics, trending-sound names, or results.
- Write [LINK] into each platform's caption or description exactly as given, in the place its packaging note requires. Never shorten or drop it.`,
    defaults: {
      PLATFORM: "Instagram, YouTube, TikTok",
      DURATION: "30",
      TOPIC: "stop retyping the same AI prompt every week",
      FACTS: "editable placeholder fields; one click opens ChatGPT or Claude; free, no signup",
      AUDIENCE: "creators and marketers who use AI but have no prompt system",
      "POST GOAL": "saves and profile visits",
      VISUAL: "screen recording of filling placeholders then clicking Open in ChatGPT",
      VOICE: "fast, plain, no hype",
      CTA: "save this for your next content day",
      LINK: "tools.ibrahimwali.com/category/ai",
    },
    optional: ["CTA", "VOICE", "LINK"],
    howTo: [
      "Set platform, duration, and what you can realistically film.",
      "Add the facts and goal for the video.",
      "Open in your assistant and read the script against a timer.",
      "Trim lines until the spoken words fit the duration.",
    ],
    faqs: [
      ...sharedFaqs("Reels and Shorts script prompt"),
      faq(
        "Does it account for video length?",
        "Yes. It budgets roughly 2.5 spoken words per second against your duration and is told to count and cut rather than overrun.",
      ),
      faq(
        "Will it suggest trending audio?",
        "It is told not to invent sound names. Pick trending audio inside the app, where the list is current.",
      ),
    ],
    benefits: [
      "Beat-by-beat table with on-screen text",
      "Hooks designed for seconds 0–2",
      "Word budget matched to duration",
    ],
    guide: [
      "Short video is won or lost in two seconds",
      "Vertical video has no patience for introductions. The hook must be visual and verbal at once, the pace has to stay quick, and the final second should either pay off or loop. A script that reads well on paper still fails if the spoken words do not fit the runtime.",
      "Tell it what you can genuinely film — a screen recording, a talking head, b-roll you own — so the shot column is usable. Set the duration honestly. Open in your assistant, then read the script aloud against a timer and cut whatever makes you rush.",
      "Verify the word budget by reading it out loud, confirm no statistic appeared that you did not supply, and choose trending audio inside the app rather than trusting a model's memory.",
    ],
  },
  {
    slug: "ai-tiktok-script-prompt",
    shortName: "AI TikTok Script Prompt",
    tagline:
      "Write TikTok scripts with a native hook, on-screen text, and a non-salesy payoff.",
    description:
      "Free AI TikTok script prompt. Describe the idea and what you can film, then open a TikTok-native script in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai tiktok script prompt, tiktok content chatgpt, tiktok hook prompt, short video script prompt",
    related: [
      "ai-reels-script-prompt",
      "ai-multi-platform-post-prompt",
      "ai-instagram-caption-prompt",
      "ai-video-script-prompt",
    ],
    template: `Act as a TikTok creator who gets watched because the videos feel native — no ad voice, no corporate intro, no bait.

Write a TikTok script.

Length: [DURATION] seconds
Topic: [TOPIC]
Hook style: [HOOK STYLE]
Facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
What I can film: [VISUAL]
Voice: [VOICE]
Call to action: [CTA]
${PLATFORM_LIMITS.tiktok}

Deliver:
1. Beat table: Timecode | Spoken line | On-screen text | Shot.
2. Three hooks in different styles (problem callout, result-first, mild contrarian) — each playable in under 2 seconds.
3. Caption under 150 characters with 2–4 discovery-relevant hashtags.
4. A comment-bait question that is genuinely useful, not "drop a 🔥".
5. One native-feel note: what makes this not look like an ad.

Hard rules:
- Speak like a person on their phone, not a brand on a billboard.
- No medical, financial, or earnings claims. No invented stats or testimonials.
- On-screen text under 8 words per card; keep it clear of the UI safe zones.
- Spoken words must fit the stated length at roughly 2.5 words per second — count and adjust.`,
    defaults: {
      DURATION: "25",
      TOPIC: "the fastest way to stop rewriting AI prompts",
      "HOOK STYLE": "problem callout",
      FACTS: "fill the placeholders, click open in ChatGPT; free and needs no account",
      AUDIENCE: "students and young professionals who use AI for coursework and work tasks",
      "POST GOAL": "profile visits and saves",
      VISUAL: "phone screen recording plus one hand-on-keyboard shot",
      VOICE: "casual, quick, friendly",
      CTA: "try it on your next assignment",
    },
    optional: ["CTA", "VOICE", "HOOK STYLE"],
    howTo: [
      "Set length, hook style, and what you can film.",
      "Add provable facts — TikTok audiences punish overclaiming.",
      "Open in your assistant, then shoot against the beat table.",
      "Add trending audio inside the app.",
    ],
    faqs: [
      ...sharedFaqs("TikTok script prompt"),
      faq(
        "Why does it avoid claims?",
        "Earnings, health, and results claims break platform policy in many regions and destroy trust. The prompt restricts output to the facts you supply.",
      ),
      faq(
        "Can I use the same script on Reels?",
        "Mostly, but pacing and caption conventions differ. Use the Reels and Shorts prompt for a version tuned to those feeds.",
      ),
    ],
    benefits: [
      "Three hook styles to test",
      "Native tone instead of ad voice",
      "Safe-zone aware on-screen text",
    ],
    guide: [
      "TikTok rejects the ad voice instantly",
      "What works here feels like a person talking to their camera, not a brand broadcasting. The hook has to land inside two seconds, on-screen text has to stay out of the interface safe zones, and claims have to be modest or the comments will do the fact-checking for you.",
      "Describe exactly what you can film so the shot column is shootable, then set a realistic duration. Open in your assistant, shoot against the beat table, and pick audio inside the app where the trending list is live.",
      "Read the spoken lines against a timer, remove anything that sounds scripted, and confirm no claim slipped in that you cannot support.",
    ],
  },
  {
    slug: "ai-youtube-metadata-prompt",
    shortName: "AI YouTube Title & Description Prompt",
    tagline:
      "Generate YouTube titles, descriptions, chapters, and tags that match the actual video.",
    description:
      "Free AI YouTube metadata prompt. Describe the video, then open titles, descriptions, chapters, and tags in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai youtube title prompt, youtube description chatgpt, video seo prompt, youtube tags prompt",
    related: [
      "ai-video-script-prompt",
      "ai-reels-script-prompt",
      "ai-seo-meta-prompt",
      "ai-podcast-notes-prompt",
    ],
    template: `Act as a YouTube strategist who writes metadata that matches the video honestly and still earns the click.

Write metadata for this video.

Video topic: [TOPIC]
What the video actually shows or teaches: [FACTS]
Audience: [AUDIENCE]
Search intent / query I want to match: [KEYWORD]
Video length: [DURATION]
Goal: [POST GOAL]
Timestamps or section notes I already have: [NOTES]
${PLATFORM_LIMITS.youtube}
Link or resource to include: [LINK]

Deliver:
1. Eight title options: five search-led, three curiosity-led. Keep each under 60 characters and mark the character count.
2. A description: first 150 characters that work as the visible snippet, then full context, then resources, then a short standard footer.
3. Chapters as "0:00 Label" lines built only from the timestamps I pasted — mark gaps [TO CONFIRM] rather than inventing times.
4. 8–12 tags, specific before generic.
5. Thumbnail text suggestions: three options, maximum four words each.
6. One pinned-comment idea.

Hard rules:
- A title must never promise something the video does not deliver. No "you won't believe", no fake urgency.
- Write [LINK] into the description's resources section exactly as given. Never shorten, paraphrase, or drop it.
- Do not invent chapter timestamps, sponsor names, or view counts.
- Keep titles readable: no ALL CAPS walls, at most one bracketed qualifier.
- A word cap applies to the description on its own. Do not shorten the description just because the titles also count.`,
    wordLimitScope: "each",
    defaults: {
      TOPIC: "building a reusable AI prompt library you will actually use",
      FACTS:
        "walks through editable placeholder prompts, tagging by audience, and opening them in ChatGPT and Claude",
      AUDIENCE: "creators and knowledge workers who use AI but have no system",
      KEYWORD: "ai prompt library",
      DURATION: "9 minutes",
      "POST GOAL": "subscribers from search traffic",
      NOTES: "0:00 intro; 1:10 the problem; 3:00 placeholder demo; 6:30 tagging; 8:20 recap",
      LINK: "tools.ibrahimwali.com/category/ai",
    },
    optional: ["LINK", "NOTES"],
    howTo: [
      "Describe what the video genuinely delivers.",
      "Paste your real timestamps so chapters are not invented.",
      "Open in your assistant and pick a title you can defend.",
      "Paste the description and chapters into YouTube Studio.",
    ],
    faqs: [
      ...sharedFaqs("YouTube metadata prompt"),
      faq(
        "Will it invent chapter timestamps?",
        "No. It can only use the timestamps you paste and must mark missing ones [TO CONFIRM].",
      ),
      faq(
        "Why limit titles to 60 characters?",
        "Longer titles get truncated in many surfaces. Sixty characters keeps the promise visible everywhere.",
      ),
    ],
    benefits: [
      "Search-led and curiosity-led title options",
      "Description written for the 150-character snippet",
      "Chapters grounded in your real timestamps",
    ],
    guide: [
      "Metadata should match the video, then earn the click",
      "YouTube titles are a promise. Overstate it and the retention curve collapses, which costs more than the extra click was worth. Descriptions have one visible snippet of roughly 150 characters, chapters need real timestamps, and tags matter far less than a title that matches intent.",
      "Say plainly what the video delivers and paste your actual section times. Open in your assistant, then choose the title you would still defend after a viewer watches the whole thing.",
      "Verify chapters against the finished edit, remove any claim the video does not support, and keep the description footer consistent across uploads.",
    ],
  },
  {
    slug: "ai-threads-post-prompt",
    shortName: "AI Threads Post Prompt",
    tagline:
      "Write conversational Threads posts that invite replies without hashtag clutter.",
    description:
      "Free AI Threads post prompt. Add topic and angle, then open conversational Threads drafts in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai threads post prompt, meta threads content chatgpt, threads caption prompt",
    related: [
      "ai-x-post-prompt",
      "ai-multi-platform-post-prompt",
      "ai-instagram-caption-prompt",
      "ai-community-reply-prompt",
    ],
    template: `Act as a writer who understands Threads: it rewards conversation and candour more than polished broadcast copy.

Write Threads posts.

Topic: [TOPIC]
Facts I can prove: [FACTS]
Angle: [POV]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Voice: [VOICE]
${PLATFORM_LIMITS.threads}
Link (clickable — put it on the last line): [LINK]

Deliver:
1. Four standalone posts under 500 characters, each with a different entry point (observation, question, small story, useful tip).
2. One short chain of three connected posts for the strongest idea.
3. A reply-starter I can add myself to keep the thread alive.
4. Character count after each post.

Hard rules:
- Conversational, first person, no corporate announcement voice.
- At most one hashtag, and only if it genuinely aids discovery.
- No reposted X copy — write for a slower, chattier feed.
- Only the facts above may be stated as true.
- Write [LINK] on the last line of the post you recommend, exactly as given. Never shorten or drop it.`,
    wordLimitScope: "each",
    defaults: {
      TOPIC: "what people actually edit when they reuse an AI prompt",
      LINK: "",
      FACTS:
        "our prompt pages expose every variable as an editable field; most people change audience, tone, and length first",
      POV: "the interesting part of prompting is the variables, not the magic words",
      AUDIENCE: "people experimenting with AI tools daily",
      "POST GOAL": "replies and follows",
      VOICE: "curious, candid, low-key",
    },
    optional: ["VOICE", "POV", "LINK"],
    howTo: [
      "Add a topic and a genuine observation.",
      "Open in your assistant and pick the entry point that fits your feed.",
      "Post and add the reply-starter yourself.",
      "Reply to comments quickly — Threads rewards it.",
    ],
    faqs: [
      ...sharedFaqs("Threads post prompt"),
      faq(
        "Can I reuse my X posts here?",
        "You can, but they usually underperform. The prompt writes for a chattier, slower feed and a 500-character limit instead of 280.",
      ),
    ],
    benefits: [
      "Four different conversational entry points",
      "500-character counts included",
      "Minimal hashtag usage by design",
    ],
    guide: [
      "Threads is a conversation, not a broadcast",
      "Posts that do well here read like something you would actually say, and replies drive most of the reach. Hashtag stacking looks out of place, and reposted X copy reads as too clipped.",
      "Give it a real observation rather than an announcement. Open in your assistant, pick the entry point that suits your account, then post and answer replies promptly.",
      "Check the character counts, keep hashtags to one or none, and avoid publishing the identical text you already posted elsewhere.",
    ],
  },
  {
    slug: "ai-reddit-post-prompt",
    shortName: "AI Reddit Post Prompt",
    tagline:
      "Draft Reddit posts that respect subreddit rules and disclose self-promotion honestly.",
    description:
      "Free AI Reddit post prompt. Set subreddit and intent, then open a rules-aware draft in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai reddit post prompt, reddit content chatgpt, subreddit post prompt, reddit self promotion rules",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-community-reply-prompt",
      "ai-research-brief-prompt",
      "ai-faq-generator-prompt",
    ],
    template: `Act as a long-time Redditor who knows that promotion without contribution gets removed, downvoted, or banned.

Draft a Reddit post.

Subreddit: [SUBREDDIT]
Subreddit rules I know: [RULES]
Topic: [TOPIC]
What I genuinely contribute: [FACTS]
My relationship to the subject (disclose honestly): [DISCLOSURE]
Audience: [AUDIENCE]
Goal: [POST GOAL]
${PLATFORM_LIMITS.reddit}
Link (only where this subreddit allows one): [LINK]

Deliver:
1. Three title options under 300 characters, written the way that subreddit actually titles posts.
2. The post body: context, the substance, then a clear question or discussion prompt.
3. A one-line honest disclosure of my affiliation, placed where the community expects it.
4. A TL;DR of two sentences maximum.
5. A rules check: list anything in the draft that could break the rules I pasted, and how to fix it.

Hard rules:
- Contribution first. If the post only exists to promote something, say so plainly and keep it short.
- No marketing voice, no emoji headers, no exclamation stacking.
- Do not invent subreddit rules; if the rules I pasted are thin, say which ones I must verify before posting.
- Never fabricate experience, credentials, or results.
- If a link is given, write [LINK] in the body exactly as given and say whether the subreddit may remove it. Never shorten or invent a URL.`,
    defaults: {
      SUBREDDIT: "r/productivity",
      RULES: "no low-effort posts; self-promotion only with disclosure and value; no referral links",
      TOPIC: "a system for reusing AI prompts instead of retyping them",
      FACTS:
        "a free set of editable prompt templates with placeholder fields; works with any assistant; no signup",
      DISCLOSURE: "I built the tool being discussed",
      AUDIENCE: "people who already use AI for work and dislike copy-paste workflows",
      "POST GOAL": "useful discussion, and clicks only if the thread finds it relevant",
      LINK: "",
    },
    optional: ["LINK"],
    howTo: [
      "Read the subreddit rules and paste the ones that apply.",
      "State your affiliation honestly in the Disclosure field.",
      "Open in your assistant and run the rules check it returns.",
      "Post, then reply to comments like a participant, not a marketer.",
    ],
    faqs: [
      ...sharedFaqs("Reddit post prompt"),
      faq(
        "Will this get around subreddit promotion rules?",
        "No, and it should not try. It drafts a contribution-first post with honest disclosure and flags parts of your draft that could break the rules you pasted.",
      ),
      faq(
        "Does it know every subreddit's rules?",
        "No. It uses only the rules you paste and tells you which ones you still need to verify.",
      ),
    ],
    benefits: [
      "Contribution-first structure",
      "Honest disclosure line included",
      "Rules check against your pasted rules",
    ],
    guide: [
      "Reddit notices marketing immediately",
      "The fastest way to fail on Reddit is to post something that reads like a press release. Communities expect contribution, native titling, and honest disclosure when you are connected to what you are discussing. Rules also vary wildly between subreddits.",
      "Paste the actual rules from the sidebar and disclose your affiliation plainly. Open in your assistant, then act on the rules check before you post. Reply to comments as a participant.",
      "Verify any rule the prompt flagged as unknown, strip remaining marketing phrasing, and accept that some subreddits will not allow your post at all.",
    ],
  },
  {
    slug: "ai-pinterest-pin-prompt",
    shortName: "AI Pinterest Pin Prompt",
    tagline:
      "Write keyword-led Pinterest titles and descriptions built for search, not hashtags.",
    description:
      "Free AI Pinterest pin prompt. Describe the pin and keyword, then open titles, descriptions, and board ideas in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai pinterest pin prompt, pinterest description chatgpt, pinterest seo prompt, pin title prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-seo-meta-prompt",
      "ai-image-generation-prompt",
      "ai-blog-outline-prompt",
    ],
    template: `Act as a Pinterest SEO specialist. Pinterest behaves like a visual search engine, so keywords matter and hashtags mostly do not.

Write pin copy.

Pin topic: [TOPIC]
Destination page: [LINK]
Primary keyword: [KEYWORD]
Supporting keywords: [KEYWORDS]
What the pin image shows: [VISUAL]
Audience: [AUDIENCE]
Goal: [POST GOAL]
${PLATFORM_LIMITS.pinterest}

Deliver:
1. Five pin titles, front-loading the keyword, each under 40 characters of visible text.
2. Three descriptions under 500 characters that read naturally and include supporting keywords without stuffing.
3. Three text-overlay options for the image, maximum five words each.
4. Board suggestions: two existing-board themes and one new board idea with a keyword-rich name.
5. One note on search intent: what a searcher expects to find after clicking.

Hard rules:
- Keywords must read like a human sentence. No comma-separated keyword dumps.
- Print [LINK] with the chosen pin as its destination URL, exactly as given.
- No hashtag blocks; at most one if genuinely useful.
- The copy must match the described image and the destination page — no bait.
- No invented prices, availability, or claims.
- Write every title and description in full. A word cap applies to each description, not to the whole set.`,
    wordLimitScope: "each",
    defaults: {
      TOPIC: "free AI prompt templates for content planning",
      LINK: "tools.ibrahimwali.com/category/ai",
      KEYWORD: "ai prompt templates",
      KEYWORDS: "content planning, chatgpt prompts, social media templates, free tools",
      VISUAL: "vertical graphic with the words “90+ editable AI prompts” on a paper-toned background",
      AUDIENCE: "bloggers, small business owners, and content planners",
      "POST GOAL": "saves and outbound clicks to the prompt library",
    },
    optional: ["KEYWORDS"],
    howTo: [
      "Pick one primary keyword and a few supporting ones.",
      "Describe the pin image and destination honestly.",
      "Open in your assistant and choose a front-loaded title.",
      "Publish with the text overlay on a vertical image.",
    ],
    faqs: [
      ...sharedFaqs("Pinterest pin prompt"),
      faq(
        "Why no hashtags?",
        "Pinterest works as a search engine. Keywords in the title and description do the discovery work, and hashtag blocks add clutter without much benefit.",
      ),
    ],
    benefits: [
      "Keyword-front-loaded titles",
      "Natural-language descriptions, no stuffing",
      "Board and overlay suggestions",
    ],
    guide: [
      "Pinterest is search, not social",
      "People arrive with an intent and type it in. That makes the primary keyword and its placement far more important than hashtags, and it makes mismatch between pin, description, and landing page very costly.",
      "Choose one primary keyword, describe the image truthfully, and name the destination. Open in your assistant, then pick the title that front-loads the keyword while still reading like a sentence.",
      "Check that the landing page delivers what the pin promises, avoid keyword dumps, and keep a consistent board structure so related pins reinforce each other.",
    ],
  },
  {
    slug: "ai-carousel-slides-prompt",
    shortName: "AI Carousel Slides Prompt",
    tagline:
      "Build slide-by-slide carousel copy for LinkedIn or Instagram with one idea per slide.",
    description:
      "Free AI carousel prompt. Set topic and slide count, then open slide-by-slide copy in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai carousel prompt, linkedin carousel chatgpt, instagram carousel copy prompt, slide copy prompt",
    related: [
      "ai-linkedin-post-prompt",
      "ai-instagram-caption-prompt",
      "ai-presentation-prompt",
      "ai-image-generation-prompt",
    ],
    template: `Act as a carousel designer-writer. You know a carousel only works if slide one earns the swipe and every slide after it delivers exactly one idea.

Write carousel copy.

Platform: [PLATFORM]
Slides: [SLIDE COUNT]
Topic: [TOPIC]
Facts I can prove: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Voice: [VOICE]
Call to action: [CTA]
Link to include: [LINK]

Carousel brief for the platform I selected:
${whenBlocks(PLATFORM_LIMITS.carouselBy)}
If I listed a platform with no brief above, say whether a carousel fits there and follow its current format.
Slide headlines stay at 8 words or fewer and supporting lines under 20 words even if a word cap is higher.

Deliver:
1. A slide table: Slide | Headline (max 8 words) | Supporting line (max 20 words) | Visual suggestion.
2. Three cover-slide options, each promising one specific outcome.
3. A final slide with the CTA and one reason to follow or save.
4. The accompanying post caption, written natively for the platform above.
5. A swipe-through check: confirm each slide can be understood in under three seconds.

Hard rules:
- One idea per slide. If a slide needs two sentences to explain, split it.
- Headlines must be readable at thumbnail size — short words, no full sentences.
- No invented statistics on any slide; use only the facts above.
- Do not repeat the cover headline verbatim on the last slide.
- Write [LINK] where that platform's brief puts it, exactly as given. Never shorten or drop it.`,
    defaults: {
      PLATFORM: "LinkedIn",
      "SLIDE COUNT": "8",
      TOPIC: "five AI prompts that replace recurring busywork",
      FACTS:
        "prompts for meeting minutes, budget variance, SEO meta, lesson plans, and social posts; all editable and free",
      AUDIENCE: "managers and content leads drowning in repeat tasks",
      "POST GOAL": "saves and profile visits",
      VOICE: "clear, confident, practical",
      CTA: "save this and start with the one you do weekly",
      LINK: "tools.ibrahimwali.com/category/ai",
    },
    optional: ["CTA", "VOICE", "LINK"],
    howTo: [
      "Set platform and slide count.",
      "List the facts each slide can draw from.",
      "Open in your assistant and build slides from the table.",
      "Export vertical slides and post with the caption provided.",
    ],
    faqs: [
      ...sharedFaqs("carousel prompt"),
      faq(
        "How many slides work best?",
        "Eight to ten is a common sweet spot: enough to build momentum, short enough to finish. The prompt follows the count you set.",
      ),
    ],
    benefits: [
      "Slide table ready for design",
      "Thumbnail-readable headlines",
      "Native caption included",
    ],
    guide: [
      "A carousel is a sequence of single ideas",
      "Cover slides sell the swipe and every following slide has about three seconds to land. Carousels fail when a slide carries two ideas, when headlines are full sentences, or when the last slide simply repeats the cover.",
      "Set the real slide count and list your facts. Open in your assistant, then design from the table — headline, supporting line, visual — and keep text large enough to read at thumbnail size.",
      "Swipe through your own draft and cut any slide you cannot grasp instantly, verify no statistic was invented, and make the final slide earn the follow rather than echo the cover.",
    ],
  },
  {
    slug: "ai-hashtag-strategy-prompt",
    shortName: "AI Hashtag Strategy Prompt",
    tagline:
      "Build tiered hashtag sets per platform instead of recycling the same block.",
    description:
      "Free AI hashtag strategy prompt. Set niche and platform, then open tiered hashtag sets in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai hashtag prompt, hashtag strategy chatgpt, instagram hashtags prompt, linkedin hashtags prompt",
    related: [
      "ai-instagram-caption-prompt",
      "ai-multi-platform-post-prompt",
      "ai-social-bio-prompt",
      "ai-seo-meta-prompt",
    ],
    template: `Act as a social strategist who treats hashtags as a discovery tool with diminishing returns, not a magic multiplier.

Build a hashtag strategy.

Platform: [PLATFORM]
Niche / topic: [TOPIC]
Account size: [LEVEL]
Audience: [AUDIENCE]
Content themes: [PILLARS]
Goal: [POST GOAL]

Hashtag conventions for the platforms I selected:
${whenBlocks(PLATFORM_LIMITS.hashtagBy)}
Tag sizes shift, so label every size estimate as approximate and tell me to verify in the app.

Deliver:
1. Three tiers per platform: broad reach, mid-size niche, and small community tags, with the recommended count for that platform. Where the brief says hashtags are not used, say that in one line instead of inventing tags.
2. Two rotation sets so I am not posting the identical block every time.
3. Tags to avoid and why (banned-pattern risk, bot-heavy, off-topic, or too generic).
4. A branded-tag suggestion with a one-line reason to use it.
5. A measurement note: what to check after two weeks to know if a tier is working.

Hard rules:
- Do not claim exact follower counts or post volumes for any tag; label all size estimates as approximate and tell me to verify in-app.
- Follow only the conventions in the briefs above. If I listed a platform with no brief, use its current norm and say so in one line.
- No engagement-pod or follow-for-follow tags.
- Only suggest tags that genuinely relate to the niche above.
- Give a complete set for every platform I listed. Do not drop one to save words.`,
    wordLimitScope: "each",
    defaults: {
      PLATFORM: "Instagram, LinkedIn",
      TOPIC: "practical AI tools and prompt workflows",
      LEVEL: "small account, under 5,000 followers",
      AUDIENCE: "content teams, educators, and solo operators",
      PILLARS: "prompt tutorials, workflow teardowns, tool reviews, privacy tips",
      "POST GOAL": "reach the right niche audience rather than maximum impressions",
    },
    optional: ["PILLARS"],
    howTo: [
      "Name your platform, niche, and account size.",
      "Open in your assistant to get tiered sets.",
      "Verify tag sizes inside the app before committing.",
      "Rotate sets and review performance after two weeks.",
    ],
    faqs: [
      ...sharedFaqs("hashtag strategy prompt"),
      faq(
        "Can it tell me exact hashtag volumes?",
        "No, and it is instructed not to pretend. Model training data goes stale fast. Check sizes in the app's search before you commit a set.",
      ),
    ],
    benefits: [
      "Tiered sets with rotation",
      "Platform-appropriate counts",
      "Avoid-list with reasons",
    ],
    guide: [
      "Hashtags are a small lever, used carefully",
      "A single recycled block of thirty tags is the common mistake. Tiering by size, rotating sets, and matching each platform's convention does more than volume, and some platforms barely use hashtags at all.",
      "Give your niche and honest account size so tier suggestions make sense. Open in your assistant, then verify tag sizes in the app — no model has current volumes.",
      "Track which tier actually brings non-followers after two weeks, drop generic tags that attract bots, and never copy a block across platforms with different conventions.",
    ],
  },
  {
    slug: "ai-content-calendar-prompt",
    shortName: "AI Content Calendar Prompt",
    tagline:
      "Plan a multi-week social calendar with pillars, platform mix, and realistic cadence.",
    description:
      "Free AI content calendar prompt. Set pillars and cadence, then open a week-by-week social plan in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai content calendar prompt, social media calendar chatgpt, content planning prompt, posting schedule prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-linkedin-post-prompt",
      "ai-newsletter-prompt",
      "ai-okr-prompt",
    ],
    template: `Act as a content lead planning a calendar that a small team can genuinely sustain, not an ambitious schedule that collapses in week two.

Build a social content calendar.

Platforms: [PLATFORM]
Weeks to plan: [WEEK COUNT]
Content pillars: [PILLARS]
Posting cadence I can sustain: [CADENCE]
Audience: [AUDIENCE]
Business goal: [POST GOAL]
Assets I already have: [FACTS]
Key dates or launches: [NOTES]

Format notes for the platforms I selected:
${whenBlocks(PLATFORM_LIMITS.calendarBy)}

Deliver:
1. A week-by-week table: Week | Day | Platform | Pillar | Working title | Format | Asset needed | CTA.
2. A pillar balance check: percentage of posts per pillar, and a warning if promotion exceeds roughly one in four posts.
3. Repurposing map: which single pieces feed multiple platforms, and how each gets rewritten natively.
4. A production reality check: total assets needed per week versus my stated cadence, flagged if unrealistic.
5. Five evergreen backups for weeks when nothing gets made.

Hard rules:
- Never schedule more than the stated cadence allows. If the pillars cannot fit, reduce scope and say what you cut.
- No invented launch dates, events, or data. Use only the key dates and assets I listed.
- Every post needs a reason to exist tied to the business goal above.
- Mark anything that depends on an asset I have not confirmed as [TO CONFIRM].`,
    wordLimitScope: "each",
    defaults: {
      PLATFORM: "LinkedIn, Instagram, X (Twitter)",
      "WEEK COUNT": "4",
      PILLARS: "prompt tutorials, workflow teardowns, privacy and local-first tooling, behind the build",
      CADENCE: "3 posts per week on LinkedIn, 2 on Instagram, 5 short posts on X",
      AUDIENCE: "content teams, educators, and developers who use AI weekly",
      "POST GOAL": "qualified visits to the AI prompt library and newsletter signups",
      FACTS: "90+ prompt pages live; screen recordings available; no paid ad budget",
      NOTES: "finance and sales prompt pack ships in week 2",
    },
    optional: ["NOTES"],
    howTo: [
      "State the cadence you can actually sustain.",
      "List pillars and the assets you already have.",
      "Open in your assistant and review the reality check.",
      "Cut scope before week one rather than after.",
    ],
    faqs: [
      ...sharedFaqs("content calendar prompt"),
      faq(
        "Will it overload my schedule?",
        "It is instructed to respect your stated cadence, flag when pillars do not fit, and tell you what it cut instead of silently adding posts.",
      ),
    ],
    benefits: [
      "Week-by-week table with assets",
      "Promotion ratio warning",
      "Evergreen backups for quiet weeks",
    ],
    guide: [
      "A calendar you can sustain beats an ambitious one",
      "Most content plans fail on production capacity, not ideas. A useful calendar states the assets each post needs, keeps promotion to a minority of slots, and reuses one strong idea across platforms with native rewrites.",
      "Be honest about cadence and the assets you already have. Open in your assistant, then read the production reality check before committing — if it says the plan does not fit, believe it.",
      "Review the pillar balance, replace anything marked [TO CONFIRM] with real dates, and keep the evergreen backups ready for the week something slips.",
    ],
  },
  {
    slug: "ai-social-bio-prompt",
    shortName: "AI Social Bio Prompt",
    tagline:
      "Write platform-correct bios that fit each character limit and say what you do.",
    description:
      "Free AI social bio prompt. Describe what you do, then open LinkedIn, X, Instagram, and more bios in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai bio generator prompt, linkedin headline chatgpt, instagram bio prompt, x bio prompt",
    related: [
      "ai-brand-voice-prompt",
      "ai-multi-platform-post-prompt",
      "ai-resume-bullets-prompt",
      "ai-landing-page-copy-prompt",
    ],
    template: `Act as a positioning writer. A good bio says who it helps and how, in the fewest words the platform allows.

Write bios.

Platforms: [PLATFORM]
Who I am / what I do: [FACTS]
Who I help: [AUDIENCE]
Proof I can show: [PROOF]
What I want people to do next: [CTA]
Voice: [VOICE]
Keywords to include naturally: [KEYWORDS]
Link-in-bio URL: [LINK]

Bio limits for the platforms I selected:
${whenBlocks(PLATFORM_LIMITS.bioBy)}
Limits change occasionally, so print the character count and tell me to verify in the app.

Deliver, per selected platform:
1. Three bio options, each inside that platform's character limit, with the count shown.
2. One keyword-aware variant where that platform's name or headline is searchable.
3. A link-in-bio label suggestion, maximum four words.
4. One line on what each option emphasises, so I can pick deliberately.

Hard rules:
- No "passionate about", "guru", "ninja", "thought leader", or unverifiable superlatives.
- Say the actual job and the actual benefit. Vague beats nothing, but specific beats vague.
- Only use the proof I listed; never invent titles, awards, or client names.
- Respect every character limit and print the count.
- Write only for the platforms I listed.
- Print [LINK] next to the link-in-bio label, exactly as given. Never shorten or invent a URL.`,
    wordLimitScope: "each",
    defaults: {
      PLATFORM: "LinkedIn, X (Twitter), Instagram",
      FACTS:
        "technology executive and builder; ships free browser tools and AI prompt libraries",
      AUDIENCE: "content teams, educators, and developers who want less busywork",
      PROOF: "90+ free tools and prompts live; 15+ years building software",
      CTA: "open the free tools",
      VOICE: "plain, confident, no hype",
      KEYWORDS: "AI prompts, free tools, privacy-first",
      LINK: "tools.ibrahimwali.com",
    },
    optional: ["KEYWORDS", "CTA", "VOICE", "PROOF", "LINK"],
    howTo: [
      "Say plainly what you do and who you help.",
      "List only provable credentials.",
      "Open in your assistant and compare the options.",
      "Paste into each platform and check the live character count.",
    ],
    faqs: [
      ...sharedFaqs("social bio prompt"),
      faq(
        "Does it know every bio character limit?",
        "It works from the limits in the prompt and prints counts so you can verify. Platforms adjust these occasionally, so confirm in the app.",
      ),
    ],
    benefits: [
      "Per-platform limits with counts",
      "Keyword variant for searchable fields",
      "Bans guru clichés by default",
    ],
    guide: [
      "A bio is positioning, not poetry",
      "Each platform gives you a different, tiny budget: a LinkedIn headline, a 160-character X bio, a 150-character Instagram bio. The job is identical everywhere — say who you help and how — but the compression differs, and clichés waste the space you have.",
      "Give it plain facts and only provable proof. Open in your assistant, compare what each option emphasises, then paste into the app and confirm the live counter agrees.",
      "Re-check bios after you change roles or offers, keep the link-in-bio label consistent with the destination, and drop any phrase you would not say out loud.",
    ],
  },
  {
    slug: "ai-community-reply-prompt",
    shortName: "AI Comment & DM Reply Prompt",
    tagline:
      "Reply to comments and DMs in brand voice, including criticism, without escalating.",
    description:
      "Free AI community reply prompt. Paste the comment, then open on-voice reply options in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai comment reply prompt, social media dm reply chatgpt, community management prompt, handle negative comment prompt",
    related: [
      "ai-customer-support-prompt",
      "ai-objection-handling-prompt",
      "ai-facebook-post-prompt",
      "ai-brand-voice-prompt",
    ],
    template: `Act as a community manager who protects the brand by being useful and calm, never defensive or sarcastic.

Draft replies.

Platform: [PLATFORM]
Comment or DM received: [COMMENT]
Sentiment: [SENTIMENT]
Facts I can state: [FACTS]
Hard limits I must admit: [CONSTRAINTS]
Brand voice: [VOICE]
Escalation path: [ESCALATION]

Deliver:
1. Three public reply options: short, standard, and warm — each usable as-is.
2. One private-message version if the issue needs details the public thread should not contain.
3. A de-escalation note: what to avoid saying here and why.
4. A decision line: reply publicly, move to DM, or do not respond — with the reason.
5. If the comment is abusive or bait, recommend the mute/block/report path instead of a reply.

Hard rules:
- Never argue, mock, or match hostility. No "as I already said".
- Admit the real limitations I listed; do not promise fixes, refunds, or timelines that are not in the facts above.
- Keep public replies short; detail belongs in DM or a support link.
- Do not ask for personal or payment details in a public reply.`,
    fields: {
      PLATFORM: { kind: "combobox", options: SOCIAL_PLATFORMS },
    },
    defaults: {
      PLATFORM: "Instagram",
      COMMENT:
        "Nice tool but how do I know you're not just collecting all my prompts on your server?",
      SENTIMENT: "sceptical but reasonable",
      FACTS:
        "placeholder editing stays in the browser; opening an assistant sends the filled prompt to that provider; privacy page explains this in detail",
      CONSTRAINTS: "we cannot control what the AI provider does with the prompt after you open it",
      VOICE: "calm, specific, non-defensive",
      ESCALATION: "point to the privacy page and offer to answer follow-ups",
    },
    optional: ["VOICE", "ESCALATION"],
    howTo: [
      "Paste the comment and note the sentiment.",
      "List facts you can state and limits you must admit.",
      "Open in your assistant and pick the right channel.",
      "Reply from your own account after a quick read-through.",
    ],
    faqs: [
      ...sharedFaqs("community reply prompt"),
      faq(
        "Will it tell me not to reply sometimes?",
        "Yes. For bait or abuse it recommends mute, block, or report instead of engagement, which is usually the right call.",
      ),
      faq(
        "Can it promise a refund or fix?",
        "No. It can only state the facts and limits you supply, and it is told not to invent timelines or compensation.",
      ),
    ],
    benefits: [
      "Short, standard, and warm options",
      "Public versus DM decision",
      "Mute/block guidance for bait",
    ],
    guide: [
      "Calm and specific beats clever",
      "Public replies are read by everyone except the person you are answering. Matching hostility costs you the audience, and over-promising a fix costs you later. The useful reply is short, admits real limits, and moves detail out of the thread.",
      "Paste the comment as received, say what you can state publicly, and be explicit about the limits you must admit. Open in your assistant, then follow the channel recommendation before you reply.",
      "Read the reply once for tone, remove anything that sounds defensive, and never request personal or payment details in public. For abuse, use the platform tools rather than a response.",
    ],
  },
  {
    slug: "ai-whatsapp-broadcast-prompt",
    shortName: "AI WhatsApp Broadcast Prompt",
    tagline:
      "Write short WhatsApp Channel or broadcast updates that respect an inbox.",
    description:
      "Free AI WhatsApp broadcast prompt. Set the update and audience, then open a concise message in ChatGPT, Claude, Grok, or Perplexity.",
    keywords:
      "ai whatsapp broadcast prompt, whatsapp channel update chatgpt, whatsapp business message prompt",
    related: [
      "ai-multi-platform-post-prompt",
      "ai-newsletter-prompt",
      "ai-customer-support-prompt",
      "ai-email-draft-prompt",
    ],
    template: `Act as a messaging writer who knows a WhatsApp message lands next to messages from family. It must be short, useful, and easy to ignore without annoyance.

Write a WhatsApp update.

Surface: [SURFACE]
Update: [TOPIC]
Facts I can state: [FACTS]
Audience: [AUDIENCE]
Goal: [POST GOAL]
Call to action: [CTA]
Link: [LINK]
${PLATFORM_LIMITS.whatsapp}

Deliver:
1. A message under 400 characters: one line of value, one line of detail, one clear action.
2. A 2-line ultra-short variant for low-interest updates.
3. An opt-out or mute-friendly closing line where appropriate.
4. A note on timing: when this should not be sent.

Hard rules:
- No "Hi dear", no mass-forward tone, no chains, no all-caps urgency.
- Write [LINK] into both variants exactly as given, and state plainly where it goes. One link maximum.
- Never imply a personal relationship that does not exist, and never promise anything beyond the facts above.
- Respect consent: this goes only to people who opted in.`,
    defaults: {
      SURFACE: "WhatsApp Channel",
      TOPIC: "new finance and sales AI prompt pack is live",
      FACTS: "19 new prompts including budget variance, invoice reminders, and sales outreach; free; no signup",
      AUDIENCE: "subscribers who opted in for tool updates",
      "POST GOAL": "clicks from people who handle finance or sales tasks",
      CTA: "open the finance prompts",
      LINK: "tools.ibrahimwali.com/category/ai?tag=finance",
    },
    optional: ["LINK", "CTA"],
    howTo: [
      "Describe the update and who opted in.",
      "Keep facts short — this is an inbox, not a feed.",
      "Open in your assistant and choose a length.",
      "Send only to opted-in recipients.",
    ],
    faqs: [
      ...sharedFaqs("WhatsApp broadcast prompt"),
      faq(
        "Is this for unsolicited marketing?",
        "No. The prompt assumes an opted-in channel or broadcast list and includes mute-friendly closings. Unsolicited messaging breaks platform rules in most regions.",
      ),
    ],
    benefits: [
      "Under 400 characters by design",
      "Ultra-short variant included",
      "Consent and timing reminders",
    ],
    guide: [
      "WhatsApp sits beside messages from family",
      "That context sets the bar: short, obviously useful, and easy to ignore. Mass-forward tone, stacked links, and false familiarity get you muted immediately, and unsolicited sends breach platform rules in many regions.",
      "Write for people who actually opted in, keep the facts to a line or two, and include one link at most. Open in your assistant, then pick the shortest version that still does the job.",
      "Check consent before sending, avoid peak personal hours, and keep an easy mute or opt-out line in regular updates.",
    ],
  },
];

/** Every prompt gets the shared response controls and quality bar. */
const COMPOSED_PROMPTS: AiPromptMeta[] = PROMPTS.map((p) => ({
  ...p,
  template: composeTemplate(p.template, p.wordLimitScope),
  defaults: {
    ...Object.fromEntries(GLOBAL_OPTIONAL_KEYS.map((k) => [k, ""])),
    ...p.defaults,
  },
  optional: [...new Set([...GLOBAL_OPTIONAL_KEYS, ...(p.optional || [])])],
}));

export const AI_PROMPT_BY_SLUG: Record<string, AiPromptMeta> = Object.fromEntries(
  COMPOSED_PROMPTS.map((p) => [p.slug, p]),
);

export const AI_PROMPT_NOTES: Record<string, [string, string, string, string]> =
  Object.fromEntries(COMPOSED_PROMPTS.map((p) => [p.slug, p.guide]));

/** True when the field is removed from the prompt if left blank. */
export function isOptionalField(slug: string, key: string) {
  return Boolean(AI_PROMPT_BY_SLUG[slug]?.optional?.includes(key));
}

export function choicesFor(key: string): string[] | undefined {
  return FIELD_SPECS[key]?.options;
}

/**
 * How a placeholder should be edited. A prompt can override the shared
 * registry when the same key means one choice in one prompt and many in another.
 */
export function fieldSpec(key: string, slug?: string): FieldSpec {
  const override = slug ? AI_PROMPT_BY_SLUG[slug]?.fields?.[key] : undefined;
  return override ?? FIELD_SPECS[key] ?? { kind: "text" };
}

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
