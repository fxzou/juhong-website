import mysql from "mysql2/promise";
import type { DatabaseConfig } from "./config";
import type { DbAdapter, DbValue } from "./adapter";
import { mysqlSchemaSql } from "./schema";

export function createMysqlAdapter(
  config: Extract<DatabaseConfig, { provider: "mysql" }>,
): DbAdapter {
  const pool = mysql.createPool({
    host: config.host,
    port: config.port,
    database: config.database,
    user: config.user,
    password: config.password,
    ssl: config.ssl ? {} : undefined,
    waitForConnections: true,
    connectionLimit: 10,
  });

  return {
    provider: "mysql",

    async migrate() {
      for (const statement of mysqlSchemaSql) {
        await pool.execute(statement);
      }
    },

    async query<T = unknown>(sql: string, params: DbValue[] = []) {
      const [rows] = await pool.execute(sql, params);
      return rows as T[];
    },

    async execute(sql: string, params: DbValue[] = []) {
      const [result] = await pool.execute<mysql.ResultSetHeader>(sql, params);
      return {
        insertId: result.insertId || undefined,
        changes: result.affectedRows,
      };
    },

    async close() {
      await pool.end();
    },
  };
}
