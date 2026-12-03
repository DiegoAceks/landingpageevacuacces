// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const launchOptions = process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {};
module.exports = defineConfig({
  testDir: './tests',
  timeout: 20000,
  reporter: [['list']],
  use: { baseURL: 'http://127.0.0.1:4173', launchOptions },
  webServer: { command: 'npx http-server . -p 4173 -s -c-1', url: 'http://127.0.0.1:4173/pages/index.html', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions } },
    { name: 'mobile', use: { ...devices['Pixel 5'], launchOptions } },
  ],
});
