import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';

const slug = JSON.parse(readFileSync('package.json', 'utf8')).name;
const chrome = { channel: 'chrome', browserName: 'chromium' };

export default defineConfig({
  testDir: 'tests/functional',
  timeout: 60000,
  workers: 4,
  reporter: 'list',
  use: { baseURL: `http://localhost:4173/${slug}/`, trace: 'off' },
  webServer: { command: 'node scripts/serve.mjs', url: `http://localhost:4173/${slug}/`, reuseExistingServer: false },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], ...chrome } },
    { name: 'phone', use: { ...devices['Pixel 7'], ...chrome } },
    { name: 'tablet', use: { ...devices['iPad (gen 7)'], ...chrome } },
  ],
});
