import { defineConfig } from "vitest/config";

const srcPath = new URL("./src", import.meta.url).pathname;
const serverOnlyStubPath = new URL(
  "./src/test/server-only.ts",
  import.meta.url,
).pathname;

export default defineConfig({
  resolve: {
    alias: {
      "@": srcPath,
      "server-only": serverOnlyStubPath,
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    clearMocks: true,
    passWithNoTests: true,
  },
});
