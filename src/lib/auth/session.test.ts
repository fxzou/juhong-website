import { describe, expect, test, vi } from "vitest";
import {
  DEFAULT_ADMIN_USERNAME,
  createSessionValue,
  verifyAdminCredentials,
  verifySessionValue,
} from "./session";

describe("admin session", () => {
  test("uses the configured default admin username", () => {
    expect(DEFAULT_ADMIN_USERNAME).toBe("fxzouv");
  });

  test("verifies configured admin credentials", () => {
    vi.stubEnv("ADMIN_USERNAME", "fxzouv");
    vi.stubEnv("ADMIN_PASSWORD", "secret");

    expect(verifyAdminCredentials("fxzouv", "secret")).toBe(true);
    expect(verifyAdminCredentials("fxzouv", "wrong")).toBe(false);
  });

  test("signs and verifies session values", () => {
    vi.stubEnv("AUTH_SECRET", "test-secret");

    const value = createSessionValue("admin");

    expect(verifySessionValue(value)).toEqual({ username: "admin" });
    expect(verifySessionValue(`${value}tampered`)).toBeNull();
  });
});
