import { describe, expect, test } from "vitest";
import { parsePostForm } from "./post";

describe("parsePostForm", () => {
  test("requires title and slug", () => {
    const result = parsePostForm({ title: "", slug: "" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.title).toBeDefined();
      expect(result.errors.slug).toBeDefined();
    }
  });

  test("rejects invalid slug", () => {
    const result = parsePostForm({ ...validPost(), slug: "Bad Slug" });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.slug).toBeDefined();
    }
  });

  test("normalizes checkbox and publish date", () => {
    const result = parsePostForm({
      ...validPost(),
      isPublished: "on",
      publishedAt: "2026-07-02",
    });

    expect(result).toMatchObject({
      success: true,
      data: {
        isPublished: true,
        publishedAt: "2026-07-02T00:00:00.000Z",
      },
    });
  });
});

function validPost() {
  return {
    title: "Packaging Trends",
    slug: "packaging-trends",
    category: "Trends",
    excerpt: "Excerpt",
    content: "Content",
    coverImage: "/cover.jpg",
    author: "Admin",
    seoTitle: "",
    seoDescription: "",
  };
}
