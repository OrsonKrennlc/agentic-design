import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.orsonkrennlc.cc.cd',
  base: '/design-skills-by-jerry',
  trailingSlash: 'always',
  output: 'static',
  outDir: './site-dist',
  build: { format: 'preserve' },
  publicDir: './.site-public',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
