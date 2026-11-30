import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e", fullyParallel: false, workers: 1, retries: 0,
  use: { baseURL: "http://127.0.0.1:3001", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
  webServer: [
    { command: "node --import tsx tests/mock-backend.ts", url: "http://127.0.0.1:8001/health", reuseExistingServer: false },
    { command: "npm run dev -- --port 3001", url: "http://127.0.0.1:3001", reuseExistingServer: false,
      env: { BACKEND_API_URL: "http://127.0.0.1:8001", BACKEND_API_SECRET: "local-test-auth-".repeat(3),
        BACKEND_VISITOR_SIGNING_KEY: "local-test-signing-".repeat(3), VERCEL_AUTOMATION_BYPASS_SECRET: "" } },
  ],
});
