import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import type { DbAdapter } from "./adapter";
import {
  createProduct,
  deleteProduct,
  getPublishedProductBySlug,
  listProducts,
  listPublishedProducts,
  updateProduct,
} from "./products";
import { seedInitialContent } from "./seed";
import { createSqliteAdapter } from "./sqlite";

describe("product repository", () => {
  let dir: string;
  let db: DbAdapter;

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-products-"));
    db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();
  });

  afterEach(async () => {
    await db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("creates and lists only published products ordered by sort order", async () => {
    await createProduct(db, productInput({ title: "Hidden", slug: "hidden", isPublished: false, sortOrder: 1 }));
    await createProduct(db, productInput({ title: "Shown B", slug: "shown-b", sortOrder: 2 }));
    await createProduct(db, productInput({ title: "Shown A", slug: "shown-a", sortOrder: 1 }));

    await expect(listPublishedProducts(db)).resolves.toMatchObject([
      { slug: "shown-a" },
      { slug: "shown-b" },
    ]);
  });

  test("returns published product by slug and hides drafts", async () => {
    await createProduct(db, productInput({ title: "Draft", slug: "draft", isPublished: false }));
    await createProduct(db, productInput({ title: "Live", slug: "live" }));

    await expect(getPublishedProductBySlug(db, "draft")).resolves.toBeNull();
    await expect(getPublishedProductBySlug(db, "live")).resolves.toMatchObject({
      title: "Live",
    });
  });

  test("updates and deletes product fields", async () => {
    const product = await createProduct(db, productInput({ title: "Old", slug: "old", isPublished: false }));

    const updated = await updateProduct(
      db,
      product.id,
      productInput({
        title: "New",
        slug: "new",
        category: "Updated",
        mainImage: "/images/product.jpg",
        galleryImages: ["/images/a.jpg"],
        specifications: [{ label: "MOQ", value: "500 pcs" }],
        seoTitle: "SEO",
        seoDescription: "SEO desc",
        sortOrder: 5,
      }),
    );

    expect(updated).toMatchObject({
      title: "New",
      category: "Updated",
      galleryImages: ["/images/a.jpg"],
      specifications: [{ label: "MOQ", value: "500 pcs" }],
    });

    await deleteProduct(db, product.id);

    await expect(listProducts(db)).resolves.toHaveLength(0);
  });

  test("seeds existing public product content once", async () => {
    await seedInitialContent(db);
    await seedInitialContent(db);

    const products = await listPublishedProducts(db);
    expect(products.length).toBeGreaterThanOrEqual(6);
    expect(products.map((product) => product.slug)).toContain("luxury-custom-caps");
  });
});

function productInput(overrides: Partial<Parameters<typeof createProduct>[1]> = {}) {
  return {
    title: "Product",
    slug: "product",
    category: "Test",
    summary: "Short summary",
    description: "Long description",
    mainImage: "",
    galleryImages: [],
    specifications: [],
    seoTitle: "",
    seoDescription: "",
    isPublished: true,
    sortOrder: 1,
    ...overrides,
  };
}
