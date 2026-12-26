import { existsSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import remarkFigureCaption from "./src/plugins/remark-figure-caption.mjs";
import remarkLinkCard from "./src/plugins/remark-link-card.mjs";

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const contentDir = fileURLToPath(new URL('./content', import.meta.url));

// CONTENT_LOCAL_PATH 使用時、content/ はプロジェクト外の記事リポジトリへの
// シンボリックリンクになる。Vite devサーバーは実体パスで判定するため、
// 記事画像が「outside of Vite serving allow list」で403になる。
// リンク先の実体パスを許可リストに加える(devサーバーのみの設定でビルドには影響しない)。
const fsAllow = [projectRoot];
if (existsSync(contentDir)) {
  const contentRealPath = realpathSync(contentDir);
  if (!contentRealPath.startsWith(projectRoot)) {
    fsAllow.push(contentRealPath);
  }
}

// https://astro.build/config
export default defineConfig({
  site: "https://hito-horobe.net",
  build: {
    format: "file",
    assets: "files",
  },
  integrations: [pagefind(), mdx()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkFigureCaption, remarkLinkCard],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      fs: {
        allow: fsAllow,
      },
    },
  },
});