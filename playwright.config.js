// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // ✅ Add BOTH reporters
  reporter: [
    ['html'], 
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],

  use: {
    baseURL: 'https://www.travelstart.co.za/',
    trace: 'on-first-retry',

    // ✅ Fix for CI
    headless: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});