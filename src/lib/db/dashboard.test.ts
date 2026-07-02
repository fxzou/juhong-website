import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import type { DbAdapter } from "./adapter";
import { getDashboardStats } from "./dashboard";
import { createInquiry, updateInquiryStatus } from "./inquiries";
import { createPost } from "./posts";
import { createProduct } from "./products";
import { createSqliteAdapter } from "./sqlite";

describe("getDashboardStats", () => {
  let dir: string;
  let db: DbAdapter;

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-dashboard-"));
    db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();
  });

  afterEach(async () => {
    await db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("returns content counts and recent new inquiries", async () => {
    await createProduct(db, productInput());
    await createPost(db, postInput());
    const handled = await createInquiry(db, inquiryInput({ name: "Handled" }));
    await updateInquiryStatus(db, handled.id, "handled");
    await createInquiry(db, inquiryInput({ name: "New Buyer" }));

    await expect(getDashboardStats(db)).resolves.toMatchObject({
      productCount: 1,
      postCount: 1,
      newInquiryCount: 1,
      recentInquiries: [{ name: "New Buyer", status: "new" }],
    });
  });
});

function productInput() {
  return {
    title: "Product",
    slug: "product",
    category: "",
    summary: "",
    description: "",
    mainImage: "",
    galleryImages: [],
    specifications: [],
    seoTitle: "",
    seoDescription: "",
    isPublished: true,
    sortOrder: 1,
  };
}

function postInput() {
  return {
    title: "Post",
    slug: "post",
    category: "",
    excerpt: "",
    content: "",
    coverImage: "",
    author: "Admin",
    seoTitle: "",
    seoDescription: "",
    isPublished: true,
    publishedAt: "2026-07-02T00:00:00.000Z",
  };
}

function inquiryInput(overrides: Partial<Parameters<typeof createInquiry>[1]> = {}) {
  return {
    name: "Buyer",
    email: "buyer@example.com",
    company: "",
    phone: "",
    productInterest: "",
    quantity: "",
    message: "Need quote",
    sourcePath: "/contact",
    productId: null,
    productTitle: "",
    ...overrides,
  };
}
