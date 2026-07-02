import "server-only";

import type { DbAdapter } from "./adapter";
import { getDatabaseConfig } from "./config";
import { createMysqlAdapter } from "./mysql";
import { seedInitialContent } from "./seed";
import { createSqliteAdapter } from "./sqlite";

let cached: Promise<DbAdapter> | null = null;

async function createAdapter() {
  const config = getDatabaseConfig();
  const adapter =
    config.provider === "mysql"
      ? createMysqlAdapter(config)
      : createSqliteAdapter(config.path);

  await adapter.migrate();
  await seedInitialContent(adapter);
  return adapter;
}

export function getDb() {
  if (!cached) {
    cached = createAdapter();
  }

  return cached;
}

export function resetDbCacheForTests() {
  cached = null;
}
