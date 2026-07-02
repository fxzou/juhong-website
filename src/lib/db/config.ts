export type DatabaseConfig =
  | {
      provider: "sqlite";
      path: string;
    }
  | {
      provider: "mysql";
      host: string;
      port: number;
      database: string;
      user: string;
      password: string;
      ssl: boolean;
    };

type Env = Record<string, string | undefined>;

function required(env: Env, key: string) {
  const value = env[key]?.trim();
  if (!value) {
    throw new Error(`${key} is required`);
  }
  return value;
}

export function getDatabaseConfig(env: Env = process.env): DatabaseConfig {
  const provider = env.DATABASE_PROVIDER?.trim() || "sqlite";

  if (provider === "sqlite") {
    return {
      provider: "sqlite",
      path: env.SQLITE_DATABASE_PATH?.trim() || "data/site.sqlite",
    };
  }

  if (provider !== "mysql") {
    throw new Error("DATABASE_PROVIDER must be mysql or sqlite");
  }

  const portValue = env.MYSQL_PORT?.trim();
  const port = portValue ? Number(portValue) : 3306;
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error("MYSQL_PORT must be a positive integer");
  }

  return {
    provider: "mysql",
    host: required(env, "MYSQL_HOST"),
    port,
    database: required(env, "MYSQL_DATABASE"),
    user: required(env, "MYSQL_USER"),
    password: required(env, "MYSQL_PASSWORD"),
    ssl: env.MYSQL_SSL?.trim().toLowerCase() === "true",
  };
}
