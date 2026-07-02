import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import type { DbAdapter, DbValue } from "./adapter";
import { sqliteSchemaSql } from "./schema";

export function createSqliteAdapter(path: string): DbAdapter {
  mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path);
  db.pragma("journal_mode = WAL");

  return {
    provider: "sqlite",

    async migrate() {
      const migrate = db.transaction(() => {
        for (const statement of sqliteSchemaSql) {
          db.exec(statement);
        }
      });
      migrate();
    },

    async query<T = unknown>(sql: string, params: DbValue[] = []) {
      return db.prepare(sql).all(...params) as T[];
    },

    async execute(sql: string, params: DbValue[] = []) {
      const result = db.prepare(sql).run(...params);
      return {
        insertId: Number(result.lastInsertRowid),
        changes: result.changes,
      };
    },

    async close() {
      db.close();
    },
  };
}
