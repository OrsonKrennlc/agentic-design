import { defineConfig } from '@playwright/test';
import astro from './astro.config.mjs';

const origin = 'http://127.0.0.1:4322';
const baseURL = `${origin}${astro.base}/`;

export default defineConfig({
  testDir: './tests',
  use: { baseURL },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4322',
    url: baseURL,
    reuseExistingServer: false,
  },
});
