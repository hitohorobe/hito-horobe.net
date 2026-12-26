#!/usr/bin/env node
// 相互リンク用バナー画像を生成する。
// 生成AI画像は使わず、SVGで文字のみのデザインを組み、sharpでPNGへ書き出す。
// 実行: npm run generate-banner
//
// 出力:
//   public/banner/banner-88x31.png   (定番の小バナー)
//   public/banner/banner-200x40.png  (横長バナー)
// フォントはOSにインストールされたものを使うため、生成はmacOSで行う想定。
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const OUT_DIR = fileURLToPath(new URL("../public/banner/", import.meta.url));

const COLORS = {
  bg: "#0d1117",
  border: "#0969da",
  accent: "#58a6ff",
  text: "#ffffff",
  sub: "#8b949e",
};

const LATIN_FONT = "'Avenir Next', 'Helvetica Neue', Helvetica, sans-serif";
const JP_FONT = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif";

const banners = [
  {
    name: "banner-88x31.png",
    width: 88,
    height: 31,
    svg: `
<svg xmlns="http://www.w3.org/2000/svg" width="88" height="31" viewBox="0 0 88 31">
  <rect x="0" y="0" width="88" height="31" fill="${COLORS.bg}"/>
  <rect x="0.5" y="0.5" width="87" height="30" fill="none" stroke="${COLORS.border}" stroke-width="1"/>
  <rect x="3" y="3" width="2" height="25" fill="${COLORS.accent}"/>
  <text x="47" y="14" text-anchor="middle" font-family="${LATIN_FONT}" font-weight="700" font-size="11.5" fill="${COLORS.text}">hito-horobe</text>
  <text x="47" y="25.5" text-anchor="middle" font-family="${LATIN_FONT}" font-weight="600" font-size="8" letter-spacing="1.2" fill="${COLORS.accent}">.NET BLOG</text>
</svg>`,
  },
  {
    name: "banner-200x40.png",
    width: 200,
    height: 40,
    svg: `
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="40" viewBox="0 0 200 40">
  <rect x="0" y="0" width="200" height="40" fill="${COLORS.bg}"/>
  <rect x="0.5" y="0.5" width="199" height="39" fill="none" stroke="${COLORS.border}" stroke-width="1"/>
  <rect x="5" y="5" width="3" height="30" fill="${COLORS.accent}"/>
  <text x="15" y="21" font-family="${LATIN_FONT}" font-weight="700" font-size="16" fill="${COLORS.text}">hito-horobe<tspan fill="${COLORS.accent}">.net</tspan></text>
  <text x="15" y="33" font-family="${JP_FONT}" font-weight="600" font-size="9" fill="${COLORS.sub}">@hito_horobeのブログ</text>
</svg>`,
  },
];

mkdirSync(OUT_DIR, { recursive: true });

for (const banner of banners) {
  const outPath = path.join(OUT_DIR, banner.name);
  await sharp(Buffer.from(banner.svg), { density: 72 })
    .resize(banner.width, banner.height)
    .png({ compressionLevel: 9 })
    .toFile(outPath);
  console.log(`[generate-banner] ${outPath}`);
}
