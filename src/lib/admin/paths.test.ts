import { describe, expect, it } from "vitest";
import { ADMIN_BASE_PATH, adminPath } from "./paths";

describe("admin paths", () => {
  it("uses the hidden operations base path", () => {
    expect(ADMIN_BASE_PATH).toBe("/juhong-ops");
  });

  it("builds admin URLs from the hidden base path", () => {
    expect(adminPath()).toBe("/juhong-ops");
    expect(adminPath("/login")).toBe("/juhong-ops/login");
    expect(adminPath("products/new")).toBe("/juhong-ops/products/new");
  });
});
