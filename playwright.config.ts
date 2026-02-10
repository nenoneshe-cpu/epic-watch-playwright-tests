import { defineConfig, devices } from '@playwright/test';
import path from 'path';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html', { outputFolder: 'playwright-report' }]],

  use: {
    baseURL: 'http://localhost:8000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false
  },

  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: path.join(__dirname, '.auth', 'user.json'),
      },

      dependencies: ['setup'],

    },

    // {
    //   name: 'chromium',
    //   testMatch: '**/loginPageTests.spec.ts',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //   },
    // },

    {
      name: 'mobile',
      testMatch: '**/mobileTest.spec.ts',
      use: { 
        ...devices['iPhone 13 Pro']},
    },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  webServer: [
    {
      command: 'node webserver.js',
      url: 'http://localhost:8000',
      reuseExistingServer: !process.env.CI,
      cwd: '../app',
    },
    {
      command: 'node server.js',
      url: 'http://localhost:3000/api/movies',
      reuseExistingServer: !process.env.CI,
      cwd: '../app',
    },
  ],
});
