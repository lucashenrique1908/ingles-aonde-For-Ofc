import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    exclude: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/*.integration.test.ts",
      "**/e2e/**",
    ],
  },
  oxc: { jsx: { runtime: "automatic" } },
});
