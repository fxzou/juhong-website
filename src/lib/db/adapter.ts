export type DbProvider = "mysql" | "sqlite";
export type DbValue = string | number | boolean | null | Date | Buffer;

export type DbAdapter = {
  provider: DbProvider;
  migrate(): Promise<void>;
  query<T = unknown>(sql: string, params?: DbValue[]): Promise<T[]>;
  execute(
    sql: string,
    params?: DbValue[],
  ): Promise<{ insertId?: number; changes?: number }>;
  close(): Promise<void>;
};
