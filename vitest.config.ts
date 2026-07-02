import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": "/home/fxzou/web-site/perfumecaps/.worktrees/trade-site-backend/src",
      "server-only": "/home/fxzou/web-site/perfumecaps/.worktrees/trade-site-backend/src/test/server-only.ts",
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    clearMocks: true,
    passWithNoTests: true,
  },
});
