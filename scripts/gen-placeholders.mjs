// Generates simple, category-tinted SVG placeholder images for each product in
// the catalog (real product photography isn't provided). Re-run after adding a
// product:  node scripts/gen-placeholders.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const catalog = JSON.parse(readFileSync(resolve(root, "src/data/catalog.json"), "utf8"));
const outDir = resolve(root, "public/images");
mkdirSync(outDir, { recursive: true });

const TINTS = {
  cameras: { bg: "#eef1ff", fg: "#474bd6" },
  sensors: { bg: "#e6fbf4", fg: "#0f9d76" },
  accessories: { bg: "#fff4e6", fg: "#d97706" },
  plan: { bg: "#f3effe", fg: "#7048e8" },
};

// Simple centered glyphs (stroked paths) per category.
const GLYPHS = {
  cameras:
    '<circle cx="100" cy="72" r="20"/><path d="M64 56h10l5-8h22l5 8h10a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H64a10 10 0 0 1-10-10V66a10 10 0 0 1 10-10Z"/>',
  sensors:
    '<circle cx="100" cy="72" r="6"/><path d="M84 56a22 22 0 0 0 0 32M116 56a22 22 0 0 1 0 32M74 46a36 36 0 0 0 0 52M126 46a36 36 0 0 0 0 52"/>',
  accessories:
    '<rect x="72" y="48" width="56" height="48" rx="6"/><path d="M88 48v18M104 48v18M120 48v18"/>',
  plan: '<path d="M100 44l24 10v16c0 15-10 26-24 30-14-4-24-15-24-30V54l24-10Z"/><path d="M90 70l7 7 14-14"/>',
};

for (const p of catalog.products) {
  const tint = TINTS[p.category] ?? TINTS.cameras;
  const glyph = GLYPHS[p.category] ?? GLYPHS.cameras;
  const file = (p.image ?? `/images/${p.id}.svg`).replace(/^\/images\//, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" width="200" height="150" role="img" aria-label="${p.title}">
  <rect width="200" height="150" rx="14" fill="${tint.bg}"/>
  <g fill="none" stroke="${tint.fg}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
</svg>
`;
  writeFileSync(resolve(outDir, file), svg, "utf8");
}

console.log(`Generated ${catalog.products.length} placeholder images in public/images`);
