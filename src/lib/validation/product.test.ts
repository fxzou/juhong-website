import { describe, expect, test } from "vitest";
import { parseProductForm } from "./product";

describe("parseProductForm", () => {
  test("requires title and slug", () => {
    const result = parseProductForm({ title: "", slug: "" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.title).toBeDefined();
      expect(result.errors.slug).toBeDefined();
    }
  });

  test("rejects invalid slug", () => {
    const result = parseProductForm({ ...validProduct(), slug: "Bad Slug" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.slug).toBeDefined();
    }
  });

  test("normalizes checkbox and specifications", () => {
    const result = parseProductForm({
      ...validProduct(),
      isPublished: "on",
      specificationsText: "MOQ: 500 pcs\nSample Lead Time: 7 days\nInvalid line",
      galleryImagesText: "/a.jpg\n/b.jpg",
      sortOrder: "5",
    });

    expect(result).toMatchObject({
      success: true,
      data: {
        isPublished: true,
        sortOrder: 5,
        galleryImages: ["/a.jpg", "/b.jpg"],
        specifications: [
          { label: "MOQ", value: "500 pcs" },
          { label: "Sample Lead Time", value: "7 days" },
        ],
      },
    });
  });
});

function validProduct() {
  return {
    title: "Luxury Cap",
    slug: "luxury-cap",
    category: "Custom",
    summary: "Summary",
    description: "Description",
    mainImage: "/main.jpg",
    galleryImagesText: "",
    specificationsText: "",
    seoTitle: "",
    seoDescription: "",
    sortOrder: "1",
  };
}
