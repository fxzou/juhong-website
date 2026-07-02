import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { createSqliteAdapter } from "./sqlite";

describe("createSqliteAdapter", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-sqlite-"));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  test("migrates and executes queries", async () => {
    const db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();

    const insert = await db.execute(
      "insert into products (title, slug, gallery_images, specifications, created_at, updated_at) values (?, ?, ?, ?, ?, ?)",
      ["Test Product", "test-product", "[]", "[]", "2026-07-02T00:00:00.000Z", "2026-07-02T00:00:00.000Z"],
    );

    expect(insert.insertId).toBe(1);

    const rows = await db.query<{ title: string; slug: string }>(
      "select title, slug from products where slug = ?",
      ["test-product"],
    );

    expect(rows).toEqual([{ title: "Test Product", slug: "test-product" }]);

    await db.close();
  });
});
