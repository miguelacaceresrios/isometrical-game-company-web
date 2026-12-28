import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  forbidOnly: Boolean(process.env.CI),
  // CHROME permite usar un navegador ya instalado en vez del de Playwright.
  use: {
    baseURL: 'http://127.0.0.1:4173',
    locale: 'es-CO',
    launchOptions: { executablePath: process.env.CHROME },
  },
  webServer: { command: 'node tests/server.mjs', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
});
