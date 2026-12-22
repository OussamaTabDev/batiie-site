/**
 * batiie — app icon set generator (sharp / libvips).
 *
 * Renders the parametric brand mark into:
 *   - transparent mark PNGs (512 / 1024 / 2048)
 *   - rounded "tile" app icons (16 … 1024) — full mark
 *   - rounded "tile" app icons (16 / 24 / 32 / 48) — simplified shell glyph
 *   - SVG masters copied into the pack
 *
 * Output: download/brand-assets/app-icons/
 * Also writes the 180 px tile to src/app/apple-icon.png (Next convention).
 */

import sharp from "sharp";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import path from "node:path";

const ROOT = "/home/z/my-project";
const SRC = path.join(ROOT, "scripts/assets-src");
const OUT = path.join(ROOT, "download/brand-assets/app-icons");

const INK = "#05070e";

const markSvg = readFileSync(path.join(SRC, "batiie-mark.svg"), "utf8");
const shellSvg = readFileSync(path.join(SRC, "batiie-shell.svg"), "utf8");

/** Compose the rounded-square app tile around an inner glyph at a given zoom. */
function tileSvg(innerSvg, size, glyphRatio) {
  // Design in a 1024 viewBox, sharp scales it to `size`.
  const R = 232; // corner radius ≈ 22.6%
  const glyphW = Math.round(1024 * glyphRatio);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#0d1730"/><stop offset="0.55" stop-color="#080e1c"/><stop offset="1" stop-color="${INK}"/>
    </linearGradient>
    <radialGradient id="g1" cx="0.22" cy="0.12" r="0.75">
      <stop stop-color="#2e6bff" stop-opacity="0.34"/><stop offset="1" stop-color="#2e6bff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.85" cy="0.95" r="0.7">
      <stop stop-color="#4fd8e8" stop-opacity="0.2"/><stop offset="1" stop-color="#4fd8e8" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip"><rect width="1024" height="1024" rx="${R}"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="1024" height="1024" fill="url(#tbg)"/>
    <rect width="1024" height="1024" fill="url(#g1)"/>
    <rect width="1024" height="1024" fill="url(#g2)"/>
    <g transform="translate(${(1024 - glyphW) / 2} ${(1024 - glyphW / 2.068) / 2 + 6})">
      <svg viewBox="-4 -3 182 88" width="${glyphW}" height="${Math.round(glyphW / 2.068)}">${stripRoot(innerSvg)}</svg>
    </g>
    <rect x="8" y="8" width="1008" height="1008" rx="${R - 8}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="4"/>
  </g>
</svg>`;
}

/** Same tile but for the square shell glyph (its own viewBox). */
function tileSvgSquare(innerSvg, size, glyphRatio) {
  const R = 232;
  const glyphW = Math.round(1024 * glyphRatio);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#0d1730"/><stop offset="0.55" stop-color="#080e1c"/><stop offset="1" stop-color="${INK}"/>
    </linearGradient>
    <radialGradient id="g1" cx="0.22" cy="0.12" r="0.75">
      <stop stop-color="#2e6bff" stop-opacity="0.34"/><stop offset="1" stop-color="#2e6bff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.85" cy="0.95" r="0.7">
      <stop stop-color="#4fd8e8" stop-opacity="0.2"/><stop offset="1" stop-color="#4fd8e8" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip"><rect width="1024" height="1024" rx="${R}"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="1024" height="1024" fill="url(#tbg)"/>
    <rect width="1024" height="1024" fill="url(#g1)"/>
    <rect width="1024" height="1024" fill="url(#g2)"/>
    <g transform="translate(${(1024 - glyphW) / 2} ${(1024 - glyphW) / 2})">
      <svg viewBox="48 2 80 80" width="${glyphW}" height="${glyphW}">${stripRoot(innerSvg, "48 2 80 80")}</svg>
    </g>
    <rect x="8" y="8" width="1008" height="1008" rx="${R - 8}" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="4"/>
  </g>
</svg>`;
}

/** Remove the outer <svg …> wrapper (and its defs-colliding nothing else). */
function stripRoot(svg, vb) {
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return inner;
}

async function render(svg, size, file) {
  await sharp(Buffer.from(svg), { density: 96 })
    .resize(size, size)
    .png()
    .toFile(path.join(OUT, file));
  console.log("✓", file);
}

async function renderWide(svg, w, h, file) {
  await sharp(Buffer.from(svg), { density: 96 })
    .resize(w, h)
    .png()
    .toFile(path.join(OUT, file));
  console.log("✓", file);
}

/* ---------------- transparent mark ---------------- */

// Render at 4x the viewBox for crispness (density trick: large px sizes).
async function markPng(size, file) {
  const buf = await sharp(Buffer.from(markSvg), { density: 96 })
    .resize(Math.round(size * 2.068), size, { fit: "fill" })
    .png()
    .toFile(path.join(OUT, file));
  console.log("✓", file);
}

/* ---------------- main ---------------- */

await renderWide(markSvg, 2048, 990, "batiie-mark-2048.png");
await markPng(1024, "batiie-mark-1024.png");
await markPng(512, "batiie-mark-512.png");

// Full-mark tiles (large sizes)
for (const s of [64, 128, 180, 256, 512, 1024]) {
  await render(tileSvg(markSvg, s, 0.66), s, `batiie-tile-${s}.png`);
}
// Shell-glyph tiles (small sizes — the full mark is too fine below 48 px)
for (const s of [16, 24, 32, 48]) {
  await render(tileSvgSquare(shellSvg, s, 0.8), s, `batiie-tile-${s}.png`);
}

// SVG masters into the pack
copyFileSync(path.join(SRC, "batiie-mark.svg"), path.join(OUT, "batiie-mark.svg"));
copyFileSync(path.join(SRC, "batiie-shell.svg"), path.join(OUT, "batiie-shell.svg"));
writeFileSync(path.join(OUT, "batiie-tile.svg"), tileSvg(markSvg, 1024, 0.66));
console.log("✓ batiie-tile.svg / batiie-mark.svg / batiie-shell.svg");

// Apple touch icon (Next.js app convention)
copyFileSync(path.join(OUT, "batiie-tile-180.png"), path.join(ROOT, "src/app/apple-icon.png"));
console.log("✓ src/app/apple-icon.png");
