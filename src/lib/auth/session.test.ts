import { describe, expect, test, vi } from "vitest";
import {
  createSessionValue,
  verifyAdminCredentials,
  verifySessionValue,
} from "./session";

describe("admin session", () => {
  test("verifies configured admin credentials", () => {
    vi.stubEnv("ADMIN_USERNAME", "admin");
    vi.stubEnv("ADMIN_PASSWORD", "secret");

    expect(verifyAdminCredentials("admin", "secret")).toBe(true);
    expect(verifyAdminCredentials("admin", "wrong")).toBe(false);
  });

  test("signs and verifies session values", () => {
    vi.stubEnv("AUTH_SECRET", "test-secret");

    const value = createSessionValue("admin");

    expect(verifySessionValue(value)).toEqual({ username: "admin" });
    expect(verifySessionValue(`${value}tampered`)).toBeNull();
  });
});
