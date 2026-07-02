import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { getDb, resetDbCacheForTests } from "./index";
import { listPublishedPosts } from "./posts";
import { listPublishedProducts } from "./products";

describe("getDb", () => {
  let dir: string;
  const previousProvider = process.env.DATABASE_PROVIDER;
  const previousSqlitePath = process.env.SQLITE_DATABASE_PATH;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-get-db-"));
    process.env.DATABASE_PROVIDER = "sqlite";
    process.env.SQLITE_DATABASE_PATH = join(dir, "site.sqlite");
    resetDbCacheForTests();
  });

  afterEach(async () => {
    const db = await getDb();
    await db.close();
    resetDbCacheForTests();

    restoreEnv("DATABASE_PROVIDER", previousProvider);
    restoreEnv("SQLITE_DATABASE_PATH", previousSqlitePath);
    rmSync(dir, { recursive: true, force: true });
  });

  test("migrates and seeds initial content", async () => {
    const db = await getDb();

    await expect(listPublishedProducts(db, 1)).resolves.toHaveLength(1);
    await expect(listPublishedPosts(db, 1)).resolves.toHaveLength(1);
  });
});

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) {
    delete process.env[name];
  } else {
    process.env[name] = value;
  }
}
