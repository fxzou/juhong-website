import { describe, expect, test } from "vitest";
import { mysqlSchemaSql, sqliteSchemaSql } from "./schema";

describe("schema SQL", () => {
  test("defines products, posts, and inquiries tables for sqlite", () => {
    const sql = sqliteSchemaSql.join("\n").toLowerCase();

    expect(sql).toContain("create table if not exists products");
    expect(sql).toContain("create table if not exists posts");
    expect(sql).toContain("create table if not exists inquiries");
  });

  test("defines products, posts, and inquiries tables for mysql", () => {
    const sql = mysqlSchemaSql.join("\n").toLowerCase();

    expect(sql).toContain("create table if not exists products");
    expect(sql).toContain("create table if not exists posts");
    expect(sql).toContain("create table if not exists inquiries");
  });

  test("uses json columns for mysql structured fields", () => {
    const sql = mysqlSchemaSql.join("\n").toLowerCase();

    expect(sql).toContain("gallery_images json");
    expect(sql).toContain("specifications json");
  });

  test("uses text columns for sqlite structured fields", () => {
    const sql = sqliteSchemaSql.join("\n").toLowerCase();

    expect(sql).toContain("gallery_images text");
    expect(sql).toContain("specifications text");
  });
});
