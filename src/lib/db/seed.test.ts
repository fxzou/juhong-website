import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import type { DbAdapter } from "./adapter";
import { listPosts } from "./posts";
import { listProducts } from "./products";
import { seedInitialContent } from "./seed";
import { createSqliteAdapter } from "./sqlite";

describe("seedInitialContent", () => {
  let dir: string;
  let db: DbAdapter;

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-seed-"));
    db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();
  });

  afterEach(async () => {
    await db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("is safe to run concurrently", async () => {
    await expect(
      Promise.all([seedInitialContent(db), seedInitialContent(db)]),
    ).resolves.toBeDefined();

    await expect(listProducts(db)).resolves.toHaveLength(6);
    await expect(listPosts(db)).resolves.toHaveLength(6);
  });
});
