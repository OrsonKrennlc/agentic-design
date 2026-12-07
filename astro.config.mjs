import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { rehypeHandbookTables, remarkHandbook } from './scripts/handbook-markdown.mjs';

const base = '/agentic-design';

export default defineConfig({
  site: 'https://www.orsonkrennlc.cc.cd',
  base,
  trailingSlash: 'always',
  output: 'static',
  outDir: './site-dist',
  build: { format: 'preserve' },
  publicDir: './.site-public',
  integrations: [react()],
  markdown: {
    processor: unified({
      smartypants: false,
      remarkPlugins: [[remarkHandbook, { base }]],
      rehypePlugins: [rehypeHandbookTables],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
