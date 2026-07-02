import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import type { DbAdapter } from "./adapter";
import {
  createInquiry,
  getInquiryById,
  listInquiries,
  updateInquiryStatus,
} from "./inquiries";
import { createSqliteAdapter } from "./sqlite";
import { parseInquiryInput } from "../validation/inquiry";

describe("inquiries", () => {
  let dir: string;
  let db: DbAdapter;

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-inquiries-"));
    db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();
  });

  afterEach(async () => {
    await db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("rejects missing required fields and invalid email", () => {
    const result = parseInquiryInput({ name: "", email: "bad", message: "" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    }
  });

  test("creates inquiry as new and lists newest first", async () => {
    await createInquiry(db, inquiryInput({ name: "Alice", email: "a@example.com" }));
    await createInquiry(db, inquiryInput({ name: "Bob", email: "b@example.com" }));

    const inquiries = await listInquiries(db);

    expect(inquiries[0]).toMatchObject({
      name: "Bob",
      status: "new",
    });
  });

  test("updates inquiry status", async () => {
    const inquiry = await createInquiry(db, inquiryInput());

    await updateInquiryStatus(db, inquiry.id, "handled");

    await expect(getInquiryById(db, inquiry.id)).resolves.toMatchObject({
      status: "handled",
    });
  });
});

function inquiryInput(overrides: Partial<Parameters<typeof createInquiry>[1]> = {}) {
  return {
    name: "Alice",
    email: "a@example.com",
    company: "",
    phone: "",
    productInterest: "Caps",
    quantity: "500",
    message: "Need quote",
    sourcePath: "/contact",
    productId: null,
    productTitle: "",
    ...overrides,
  };
}
