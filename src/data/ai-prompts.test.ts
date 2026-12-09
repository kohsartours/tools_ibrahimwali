import { describe, it, expect } from "vitest";
import {
  AI_AUDIENCE_TAGS,
  AI_PROMPT_TOOLS,
  assertPromptTagsComplete,
  choicesFor,
  extractPlaceholders,
  fillPromptTemplate,
  getAiPrompt,
  GLOBAL_OPTIONAL_KEYS,
  LANGUAGE_CHOICES,
  placeholderHint,
} from "./ai-prompts";
import { promptFitsInUrl, resolvePlatformHref, AI_PLATFORMS } from "../lib/ai-platforms";

describe("AI prompt catalog", () => {
  it("ships at least 50 prompt tools with unique slugs", () => {
    expect(AI_PROMPT_TOOLS.length).toBeGreaterThanOrEqual(50);
    expect(new Set(AI_PROMPT_TOOLS.map((t) => t.slug)).size).toBe(
      AI_PROMPT_TOOLS.length,
    );
  });

  it("tags every prompt for at least one audience", () => {
    expect(() => assertPromptTagsComplete()).not.toThrow();
    for (const tool of AI_PROMPT_TOOLS) {
      expect(tool.tags?.length).toBeGreaterThan(0);
      for (const tag of tool.tags || []) {
        expect(AI_AUDIENCE_TAGS).toHaveProperty(tag);
      }
    }
  });

  it("fills placeholders and leaves unknown keys visible", () => {
    const template = "Write about [TOPIC] for [AUDIENCE]. Keep [MISSING].";
    expect(extractPlaceholders(template)).toEqual([
      "TOPIC",
      "AUDIENCE",
      "MISSING",
    ]);
    expect(
      fillPromptTemplate(template, { TOPIC: "SEO", AUDIENCE: "builders" }),
    ).toBe("Write about SEO for builders. Keep [MISSING].");
  });

  it("explains what to put in each field and includes the example prefill", () => {
    const tip = placeholderHint("AUDIENCE", "product managers");
    expect(tip.toLowerCase()).toContain("who will read");
    expect(tip).toContain("product managers");
    expect(placeholderHint("UNKNOWN_FIELD")).toContain("UNKNOWN_FIELD".toLowerCase());
  });

  it("has editable defaults for every placeholder in every prompt", () => {
    for (const tool of AI_PROMPT_TOOLS) {
      const meta = getAiPrompt(tool.slug)!;
      const keys = extractPlaceholders(meta.template);
      const optional = new Set(meta.optional || []);
      expect(keys.length).toBeGreaterThan(0);
      for (const key of keys) {
        expect(meta.defaults).toHaveProperty(key);
        if (!optional.has(key)) {
          expect(String(meta.defaults[key]).length).toBeGreaterThan(0);
        }
      }
      const filled = fillPromptTemplate(
        meta.template,
        meta.defaults,
        meta.optional,
      );
      expect(filled.length).toBeGreaterThan(meta.template.length / 3);
    }
  });

  it("carries the quality bar and response controls on every prompt", () => {
    for (const tool of AI_PROMPT_TOOLS) {
      const meta = getAiPrompt(tool.slug)!;
      expect(meta.template).toContain("Operating rules");
      expect(meta.template).toContain("[WORD LIMIT]");
      for (const key of GLOBAL_OPTIONAL_KEYS) {
        expect(meta.optional).toContain(key);
        expect(meta.defaults[key]).toBe("");
      }
    }
  });

  it("offers 50+ output languages on every prompt and in translation fields", () => {
    // Copy across the UI and README promises 90 languages.
    expect(LANGUAGE_CHOICES.length).toBe(90);
    expect(new Set(LANGUAGE_CHOICES).size).toBe(LANGUAGE_CHOICES.length);
    for (const key of ["OUTPUT LANGUAGE", "TARGET LANG", "SOURCE LANG"]) {
      expect(choicesFor(key)!.length, key).toBeGreaterThanOrEqual(50);
    }
    expect(choicesFor("SOURCE LANG")![0]).toContain("Auto-detect");

    const meta = getAiPrompt("ai-blog-outline-prompt")!;
    const urdu = fillPromptTemplate(
      meta.template,
      { ...meta.defaults, "OUTPUT LANGUAGE": "Urdu" },
      meta.optional,
    );
    expect(urdu).toContain("Write the entire answer in Urdu");
    expect(urdu).not.toContain("[OUTPUT LANGUAGE]");
    expect(
      fillPromptTemplate(meta.template, meta.defaults, meta.optional),
    ).not.toContain("Write the entire answer in");
  });

  it("drops optional lines and blocks when their fields are blank", () => {
    const meta = getAiPrompt("ai-linkedin-post-prompt")!;
    const bare = fillPromptTemplate(meta.template, meta.defaults, meta.optional);
    expect(bare).not.toContain("Hard word limit");
    expect(bare).not.toContain("Response controls");
    expect(bare).not.toContain("[WORD LIMIT]");

    const limited = fillPromptTemplate(
      meta.template,
      { ...meta.defaults, "WORD LIMIT": "150" },
      meta.optional,
    );
    expect(limited).toContain("Response controls");
    expect(limited).toContain("Hard word limit: 150 words");
    expect(limited).not.toContain("[OUTPUT LANGUAGE]");
  });

  it("writes platform-tailored social prompts with real limits", () => {
    const expected = [
      "ai-linkedin-post-prompt",
      "ai-x-post-prompt",
      "ai-instagram-caption-prompt",
      "ai-facebook-post-prompt",
      "ai-multi-platform-post-prompt",
      "ai-tiktok-script-prompt",
      "ai-youtube-metadata-prompt",
      "ai-threads-post-prompt",
      "ai-reddit-post-prompt",
      "ai-pinterest-pin-prompt",
    ];
    for (const slug of expected) {
      expect(getAiPrompt(slug), slug).toBeTruthy();
    }
    expect(getAiPrompt("ai-x-post-prompt")!.template).toContain(
      "280 characters",
    );
    expect(getAiPrompt("ai-instagram-caption-prompt")!.template).toContain(
      "2,200 characters",
    );
    const multi = getAiPrompt("ai-multi-platform-post-prompt")!;
    for (const platform of ["LinkedIn", "Instagram", "Pinterest", "Reddit"]) {
      expect(multi.template).toContain(platform);
    }
  });

  it("resolves open-in-assistant links for short prompts", () => {
    const chatgpt = AI_PLATFORMS.find((p) => p.id === "chatgpt")!;
    const short = resolvePlatformHref(chatgpt, "Hello world");
    expect(short.copyFirst).toBe(false);
    expect(short.href).toContain("chatgpt.com");
    expect(promptFitsInUrl("x".repeat(20))).toBe(true);
  });
});
