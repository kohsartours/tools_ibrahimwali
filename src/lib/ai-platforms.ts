/** Deep-link helpers for opening a filled prompt in popular AI assistants. */
export type AiPlatform = {
  id: string;
  name: string;
  /** Shown under the name in the UI. */
  note: string;
  /** Prefer copying first when the provider has no reliable query deep-link. */
  copyFirst?: boolean;
  /** Build a URL that opens with the prompt, if supported. */
  buildUrl?: (prompt: string) => string;
  /** Fallback homepage when copy-first or URL is too long. */
  homeUrl: string;
};

/**
 * Practical encoded-query budget for assistant deep links. The binding limit
 * is the ~8 KB request line that common front-ends (Apache 8190, nginx 8 KB)
 * accept, so this leaves room for the longest provider base URL. Longer
 * prompts fall back to copy-and-open.
 */
export const AI_PROMPT_URL_LIMIT = 7600;

export function encodePromptQuery(prompt: string) {
  return encodeURIComponent(prompt);
}

export function promptFitsInUrl(prompt: string) {
  return encodePromptQuery(prompt).length <= AI_PROMPT_URL_LIMIT;
}

export const AI_PLATFORMS: AiPlatform[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    note: "Open with prompt",
    homeUrl: "https://chatgpt.com/",
    buildUrl: (p) => `https://chatgpt.com/?q=${encodePromptQuery(p)}`,
  },
  {
    id: "claude",
    name: "Claude",
    note: "Open with prompt",
    homeUrl: "https://claude.ai/new",
    buildUrl: (p) => `https://claude.ai/new?q=${encodePromptQuery(p)}`,
  },
  {
    id: "grok",
    name: "Grok",
    note: "Open with prompt",
    homeUrl: "https://grok.com/",
    buildUrl: (p) => `https://grok.com/?q=${encodePromptQuery(p)}`,
  },
  {
    id: "perplexity",
    name: "Perplexity",
    note: "Open with prompt",
    homeUrl: "https://www.perplexity.ai/",
    buildUrl: (p) =>
      `https://www.perplexity.ai/search?q=${encodePromptQuery(p)}`,
  },
  {
    id: "gemini",
    name: "Gemini",
    note: "Copy prompt & open",
    copyFirst: true,
    homeUrl: "https://gemini.google.com/app",
  },
  {
    id: "copilot",
    name: "Copilot",
    note: "Copy prompt & open",
    copyFirst: true,
    homeUrl: "https://copilot.microsoft.com/",
  },
  {
    id: "mistral",
    name: "Mistral Le Chat",
    note: "Copy prompt & open",
    copyFirst: true,
    homeUrl: "https://chat.mistral.ai/",
  },
  {
    id: "poe",
    name: "Poe",
    note: "Copy prompt & open",
    copyFirst: true,
    homeUrl: "https://poe.com/",
  },
  {
    id: "phind",
    name: "Phind",
    note: "Open with prompt",
    homeUrl: "https://www.phind.com/",
    buildUrl: (p) => `https://www.phind.com/search?q=${encodePromptQuery(p)}`,
  },
  {
    id: "you",
    name: "You.com",
    note: "Open with prompt",
    homeUrl: "https://you.com/",
    buildUrl: (p) => `https://you.com/search?q=${encodePromptQuery(p)}`,
  },
];

export function resolvePlatformHref(platform: AiPlatform, prompt: string) {
  if (platform.copyFirst || !platform.buildUrl || !promptFitsInUrl(prompt)) {
    return { href: platform.homeUrl, copyFirst: true as const };
  }
  return { href: platform.buildUrl(prompt), copyFirst: false as const };
}
