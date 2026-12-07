const { defineConfig } = require('@playwright/test');

const E2E_PORT = process.env.E2E_PORT || '3100';
const BASE_URL = `http://127.0.0.1:${E2E_PORT}`;

module.exports = defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.js',
  timeout: 90000,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: BASE_URL,
    headless: true,
    viewport: { width: 1280, height: 800 }
  },
  webServer: {
    command: 'node e2e/start-test-server.js',
    url: `${BASE_URL}/api/health`,
    reuseExistingServer: false,
    timeout: 20000
  }
});
