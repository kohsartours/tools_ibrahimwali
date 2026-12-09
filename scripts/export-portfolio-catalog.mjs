/**
 * Export a slim tool catalog for the portfolio /tools listing.
 * Writes ../src/data/tools-catalog.json (relative to the monorepo root).
 *
 * Usage (from tools-site/): node scripts/export-portfolio-catalog.mjs
 */
import { createServer } from "vite";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const toolsSiteRoot = resolve(root, "..");
const outPath = resolve(toolsSiteRoot, "../src/data/tools-catalog.json");

const vite = await createServer({
  root: toolsSiteRoot,
  configFile: resolve(toolsSiteRoot, "vite.config.ts"),
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const mod = await vite.ssrLoadModule("/src/data/tools.ts");
  const categories = mod.TOOL_CATEGORIES;
  const tools = mod.TOOLS.map((t) => ({
    slug: t.slug,
    shortName: t.shortName,
    tagline: t.tagline,
    category: t.category,
    icon: t.icon,
    tags: t.tags || [],
  }));

  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    siteUrl: "https://tools.ibrahimwali.com",
    categories: Object.fromEntries(
      Object.entries(categories).map(([id, meta]) => [
        id,
        { label: meta.label, blurb: meta.blurb },
      ]),
    ),
    categoryOrder: [
      "ai",
      "developer",
      "seo",
      "generator",
      "image",
      "text",
      "calculator",
    ],
    tools,
  };

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Wrote ${tools.length} tools → ${outPath.replace(toolsSiteRoot + "/../", "")}`,
  );
} finally {
  await vite.close();
}
