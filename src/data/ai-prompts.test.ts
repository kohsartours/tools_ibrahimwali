import { describe, it, expect } from "vitest";
import {
  AI_AUDIENCE_TAGS,
  AI_PROMPT_TOOLS,
  assertPromptTagsComplete,
  extractPlaceholders,
  fillPromptTemplate,
  getAiPrompt,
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
      expect(keys.length).toBeGreaterThan(0);
      for (const key of keys) {
        expect(meta.defaults).toHaveProperty(key);
        expect(String(meta.defaults[key]).length).toBeGreaterThan(0);
      }
      const filled = fillPromptTemplate(meta.template, meta.defaults);
      expect(filled.length).toBeGreaterThan(meta.template.length / 2);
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
