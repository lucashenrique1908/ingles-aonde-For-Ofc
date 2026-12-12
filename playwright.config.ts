import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:4300" },
  webServer: {
    command: "npm run start -w web",
    url: "http://localhost:4300/pt",
    timeout: 60000,
  },
});
