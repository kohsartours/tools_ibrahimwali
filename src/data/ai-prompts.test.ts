import { describe, it, expect } from "vitest";
import {
  AI_AUDIENCE_TAGS,
  AI_PROMPT_TOOLS,
  assertPromptTagsComplete,
  choicesFor,
  extractPlaceholders,
  fieldSpec,
  fillPromptTemplate,
  getAiPrompt,
  GLOBAL_OPTIONAL_KEYS,
  LANGUAGE_CHOICES,
  listIncludes,
  placeholderHint,
  SOCIAL_PLATFORMS,
  splitList,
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

  it("offers platforms as a multi-select and parses the stored value", () => {
    const spec = fieldSpec("PLATFORM");
    expect(spec.kind).toBe("multiselect");
    expect(spec.allowCustom).toBe(true);
    expect(spec.options).toEqual(SOCIAL_PLATFORMS);
    expect(fieldSpec("DETAIL LEVEL").kind).toBe("select");
    expect(fieldSpec("OUTPUT LANGUAGE").kind).toBe("combobox");
    expect(fieldSpec("TOPIC").kind).toBe("text");

    expect(splitList("LinkedIn, X (Twitter);Threads")).toEqual([
      "LinkedIn",
      "X (Twitter)",
      "Threads",
    ]);
    expect(listIncludes("LinkedIn, Instagram", "Instagram")).toBe(true);
    expect(listIncludes("LinkedIn, Instagram", "TikTok")).toBe(false);
    expect(listIncludes("Twitter", "X (Twitter)")).toBe(true);
    expect(listIncludes("Instagram Reels and YouTube Shorts", "YouTube")).toBe(
      true,
    );
  });

  it("includes briefs only for the platforms the user selected", () => {
    const meta = getAiPrompt("ai-multi-platform-post-prompt")!;
    const filled = fillPromptTemplate(
      meta.template,
      { ...meta.defaults, PLATFORM: "LinkedIn, X (Twitter)" },
      meta.optional,
    );
    expect(filled).toContain("LinkedIn — 3,000-char cap");
    expect(filled).toContain("X (Twitter) — 280 chars per post");
    for (const dropped of [
      "Instagram —",
      "Facebook —",
      "TikTok —",
      "YouTube —",
      "Threads —",
      "Reddit —",
      "Pinterest —",
      "WhatsApp Channel —",
    ]) {
      expect(filled, dropped).not.toContain(dropped);
    }
  });

  it("requires the link verbatim and per-deliverable word limits in multi-platform output", () => {
    const meta = getAiPrompt("ai-multi-platform-post-prompt")!;
    expect(meta.wordLimitScope).toBe("each");
    const filled = fillPromptTemplate(
      meta.template,
      { ...meta.defaults, "WORD LIMIT": "220" },
      meta.optional,
    );
    expect(filled).toContain("tools.ibrahimwali.com/category/ai");
    expect(filled).toContain("verbatim and in full for every platform");
    expect(filled).toContain("220 words per deliverable");
    expect(filled).not.toContain("<!--");

    // A casual-audience shortcut must not collapse professional posts.
    expect(filled).toContain("ceiling, not a target");
    expect(filled).not.toContain("short wins");
  });

  it("tells the model where to write the link, and drops the rule when blank", () => {
    const withLink = AI_PROMPT_TOOLS.map((t) => getAiPrompt(t.slug)!).filter(
      (m) => extractPlaceholders(m.template).includes("LINK"),
    );
    expect(withLink.length).toBeGreaterThanOrEqual(6);
    for (const meta of withLink) {
      const url = "example.com/offer";
      const filled = fillPromptTemplate(
        meta.template,
        { ...meta.defaults, LINK: url },
        meta.optional,
      );
      // Once as context and once as an instruction about where it belongs.
      expect(
        filled.split(url).length - 1,
        meta.slug,
      ).toBeGreaterThanOrEqual(2);

      // A blank optional link removes every line that mentions it. Prompts
      // where the link is required (a Pinterest pin destination) keep the
      // bracket so the gap stays visible.
      if (meta.optional?.includes("LINK")) {
        const blank = fillPromptTemplate(
          meta.template,
          { ...meta.defaults, LINK: "" },
          meta.optional,
        );
        expect(blank, meta.slug).not.toContain("[LINK]");
      }
    }
  });

  it("keeps platform rules only for the platforms selected, across the social prompts", () => {
    const cases: [string, string, string, string][] = [
      [
        "ai-carousel-slides-prompt",
        "LinkedIn",
        "LinkedIn carousel",
        "Instagram carousel",
      ],
      [
        "ai-hashtag-strategy-prompt",
        "Instagram, LinkedIn",
        "Instagram hashtags",
        "TikTok hashtags",
      ],
      [
        "ai-social-bio-prompt",
        "LinkedIn, X (Twitter), Instagram",
        "LinkedIn bio",
        "TikTok bio",
      ],
      [
        "ai-reels-script-prompt",
        "YouTube",
        "YouTube Shorts packaging",
        "TikTok packaging",
      ],
      [
        "ai-social-captions-prompt",
        "LinkedIn, X (Twitter)",
        "LinkedIn — 3,000-char cap",
        "TikTok —",
      ],
      [
        "ai-content-calendar-prompt",
        "LinkedIn, Instagram",
        "LinkedIn — a text",
        "TikTok — a short video",
      ],
    ];
    for (const [slug, platform, kept, dropped] of cases) {
      const meta = getAiPrompt(slug)!;
      const filled = fillPromptTemplate(
        meta.template,
        { ...meta.defaults, PLATFORM: platform },
        meta.optional,
      );
      expect(filled, slug).toContain(kept);
      expect(filled, slug).not.toContain(dropped);
      expect(filled, slug).not.toContain("<!--");
    }
  });

  it("includes ad-channel limits only for the channel selected", () => {
    const meta = getAiPrompt("ai-ad-copy-prompt")!;
    const metaAds = fillPromptTemplate(
      meta.template,
      { ...meta.defaults, CHANNEL: "Meta feed" },
      meta.optional,
    );
    expect(metaAds).toContain("Meta feed —");
    expect(metaAds).not.toContain("Google Search RSA —");
    expect(metaAds).not.toContain("LinkedIn ads —");
  });

  it("uses a single choice where a prompt takes one value, and many where it takes several", () => {
    expect(fieldSpec("PLATFORM", "ai-community-reply-prompt").kind).toBe(
      "combobox",
    );
    expect(fieldSpec("PLATFORM", "ai-multi-platform-post-prompt").kind).toBe(
      "multiselect",
    );
    expect(fieldSpec("MIX", "ai-interview-questions-prompt").kind).toBe(
      "multiselect",
    );
    expect(fieldSpec("FORMAT", "ai-quiz-generator-prompt").kind).toBe("select");
    expect(fieldSpec("TYPE", "ai-mermaid-diagram-prompt").kind).toBe("select");
    expect(fieldSpec("FORMAT", "ai-instagram-caption-prompt").kind).toBe(
      "select",
    );
    expect(fieldSpec("CHANNEL", "ai-ad-copy-prompt").kind).toBe("combobox");
  });

  it("resolves open-in-assistant links for short prompts", () => {
    const chatgpt = AI_PLATFORMS.find((p) => p.id === "chatgpt")!;
    const short = resolvePlatformHref(chatgpt, "Hello world");
    expect(short.copyFirst).toBe(false);
    expect(short.href).toContain("chatgpt.com");
    expect(promptFitsInUrl("x".repeat(20))).toBe(true);
  });
});
