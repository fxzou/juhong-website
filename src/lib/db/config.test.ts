import { describe, expect, test } from "vitest";
import { getDatabaseConfig } from "./config";

describe("getDatabaseConfig", () => {
  test("defaults to sqlite with local database path", () => {
    expect(getDatabaseConfig({})).toEqual({
      provider: "sqlite",
      path: "data/site.sqlite",
    });
  });

  test("uses configured sqlite path", () => {
    expect(
      getDatabaseConfig({
        DATABASE_PROVIDER: "sqlite",
        SQLITE_DATABASE_PATH: "tmp/local.sqlite",
      }),
    ).toEqual({
      provider: "sqlite",
      path: "tmp/local.sqlite",
    });
  });

  test("requires mysql connection fields", () => {
    expect(() => getDatabaseConfig({ DATABASE_PROVIDER: "mysql" })).toThrow(
      "MYSQL_HOST is required",
    );
  });

  test("parses mysql configuration defaults", () => {
    expect(
      getDatabaseConfig({
        DATABASE_PROVIDER: "mysql",
        MYSQL_HOST: "db.example.com",
        MYSQL_DATABASE: "site",
        MYSQL_USER: "site_user",
        MYSQL_PASSWORD: "secret",
      }),
    ).toEqual({
      provider: "mysql",
      host: "db.example.com",
      port: 3306,
      database: "site",
      user: "site_user",
      password: "secret",
      ssl: false,
    });
  });

  test("parses mysql port and ssl", () => {
    expect(
      getDatabaseConfig({
        DATABASE_PROVIDER: "mysql",
        MYSQL_HOST: "db.example.com",
        MYSQL_PORT: "3307",
        MYSQL_DATABASE: "site",
        MYSQL_USER: "site_user",
        MYSQL_PASSWORD: "secret",
        MYSQL_SSL: "true",
      }),
    ).toMatchObject({
      provider: "mysql",
      port: 3307,
      ssl: true,
    });
  });
});
