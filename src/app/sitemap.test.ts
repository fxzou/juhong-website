import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { getDb, resetDbCacheForTests } from "@/lib/db";
import sitemap from "./sitemap";

describe("sitemap", () => {
  let dir: string;
  const previousProvider = process.env.DATABASE_PROVIDER;
  const previousSqlitePath = process.env.SQLITE_DATABASE_PATH;
  const previousSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-sitemap-"));
    process.env.DATABASE_PROVIDER = "sqlite";
    process.env.SQLITE_DATABASE_PATH = join(dir, "site.sqlite");
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.com";
    resetDbCacheForTests();
  });

  afterEach(async () => {
    const db = await getDb();
    await db.close();
    resetDbCacheForTests();

    restoreEnv("DATABASE_PROVIDER", previousProvider);
    restoreEnv("SQLITE_DATABASE_PATH", previousSqlitePath);
    restoreEnv("NEXT_PUBLIC_SITE_URL", previousSiteUrl);
    rmSync(dir, { recursive: true, force: true });
  });

  test("includes published product and blog detail routes", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain("https://example.com/products/luxury-custom-caps");
    expect(urls).toContain("https://example.com/blog/future-sustainable-perfume-packaging");
  });
});

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) {
    delete process.env[name];
  } else {
    process.env[name] = value;
  }
}
