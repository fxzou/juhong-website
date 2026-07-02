import { beforeEach, describe, expect, test, vi } from "vitest";
import type { Product } from "@/lib/db/types";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getDb: vi.fn(),
  createProduct: vi.fn(),
  updateProduct: vi.fn(),
  deleteProduct: vi.fn(),
  getProductById: vi.fn(),
  revalidatePath: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  requireAdmin: mocks.requireAdmin,
}));

vi.mock("@/lib/db", () => ({
  getDb: mocks.getDb,
}));

vi.mock("@/lib/db/products", () => ({
  createProduct: mocks.createProduct,
  updateProduct: mocks.updateProduct,
  deleteProduct: mocks.deleteProduct,
  getProductById: mocks.getProductById,
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

describe("admin product actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getDb.mockResolvedValue({ provider: "sqlite" });
    mocks.redirect.mockImplementation((path: string) => {
      throw new Error(`REDIRECT:${path}`);
    });
  });

  test("createProductAction requires admin and returns validation errors", async () => {
    const { createProductAction } = await import("./products");
    const formData = new FormData();
    formData.set("title", "");
    formData.set("slug", "");

    const result = await createProductAction({}, formData);

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createProduct).not.toHaveBeenCalled();
    expect(result.errors?.title).toContain("Title is required");
  });

  test("createProductAction creates product, revalidates paths, and redirects", async () => {
    const product = productRecord({ id: 12, slug: "new-cap" });
    mocks.createProduct.mockResolvedValue(product);
    const { createProductAction } = await import("./products");

    await expect(createProductAction({}, productFormData())).rejects.toThrow(
      "REDIRECT:/juhong-ops/products",
    );

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createProduct).toHaveBeenCalledWith(expect.anything(), {
      title: "New Cap",
      slug: "new-cap",
      category: "Custom Caps",
      summary: "Short summary",
      description: "Long description",
      mainImage: "/images/new-cap.jpg",
      galleryImages: ["/images/new-cap.jpg", "/images/new-cap-2.jpg"],
      specifications: [{ label: "MOQ", value: "3000 pcs" }],
      seoTitle: "New Cap SEO",
      seoDescription: "SEO description",
      isPublished: true,
      sortOrder: 7,
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/products");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/products/new-cap");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/juhong-ops/products");
  });

  test("updateProductAction updates existing product and revalidates old and new slugs", async () => {
    mocks.getProductById.mockResolvedValue(productRecord({ id: 5, slug: "old-cap" }));
    mocks.updateProduct.mockResolvedValue(productRecord({ id: 5, slug: "new-cap" }));
    const { updateProductAction } = await import("./products");

    await expect(updateProductAction(5, {}, productFormData())).rejects.toThrow(
      "REDIRECT:/juhong-ops/products",
    );

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.updateProduct).toHaveBeenCalledWith(expect.anything(), 5, expect.objectContaining({
      slug: "new-cap",
    }));
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/products/old-cap");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/products/new-cap");
  });

  test("deleteProductAction deletes product and revalidates product paths", async () => {
    mocks.getProductById.mockResolvedValue(productRecord({ id: 9, slug: "deleted-cap" }));
    const { deleteProductAction } = await import("./products");

    await expect(deleteProductAction(9)).rejects.toThrow("REDIRECT:/juhong-ops/products");

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.deleteProduct).toHaveBeenCalledWith(expect.anything(), 9);
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/products/deleted-cap");
  });
});

function productFormData() {
  const formData = new FormData();
  formData.set("title", "New Cap");
  formData.set("slug", "new-cap");
  formData.set("category", "Custom Caps");
  formData.set("summary", "Short summary");
  formData.set("description", "Long description");
  formData.set("mainImage", "/images/new-cap.jpg");
  formData.set("galleryImagesText", "/images/new-cap.jpg\n/images/new-cap-2.jpg");
  formData.set("specificationsText", "MOQ: 3000 pcs");
  formData.set("seoTitle", "New Cap SEO");
  formData.set("seoDescription", "SEO description");
  formData.set("isPublished", "on");
  formData.set("sortOrder", "7");
  return formData;
}

function productRecord(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    title: "Cap",
    slug: "cap",
    category: "",
    summary: "",
    description: "",
    mainImage: "",
    galleryImages: [],
    specifications: [],
    seoTitle: "",
    seoDescription: "",
    isPublished: true,
    sortOrder: 0,
    createdAt: "2026-07-02T00:00:00.000Z",
    updatedAt: "2026-07-02T00:00:00.000Z",
    ...overrides,
  };
}
