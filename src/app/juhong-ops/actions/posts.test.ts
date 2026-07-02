import { beforeEach, describe, expect, test, vi } from "vitest";
import type { Post } from "@/lib/db/types";

const mocks = vi.hoisted(() => ({
  requireAdmin: vi.fn(),
  getDb: vi.fn(),
  createPost: vi.fn(),
  updatePost: vi.fn(),
  deletePost: vi.fn(),
  getPostById: vi.fn(),
  revalidatePath: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/auth/session", () => ({
  requireAdmin: mocks.requireAdmin,
}));

vi.mock("@/lib/db", () => ({
  getDb: mocks.getDb,
}));

vi.mock("@/lib/db/posts", () => ({
  createPost: mocks.createPost,
  updatePost: mocks.updatePost,
  deletePost: mocks.deletePost,
  getPostById: mocks.getPostById,
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
}));

describe("admin post actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.getDb.mockResolvedValue({ provider: "sqlite" });
    mocks.redirect.mockImplementation((path: string) => {
      throw new Error(`REDIRECT:${path}`);
    });
  });

  test("createPostAction requires admin and returns validation errors", async () => {
    const { createPostAction } = await import("./posts");
    const formData = new FormData();
    formData.set("title", "");
    formData.set("slug", "");

    const result = await createPostAction({}, formData);

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createPost).not.toHaveBeenCalled();
    expect(result.errors?.title).toContain("Title is required");
  });

  test("createPostAction creates post, revalidates paths, and redirects", async () => {
    mocks.createPost.mockResolvedValue(postRecord({ id: 3, slug: "new-post" }));
    const { createPostAction } = await import("./posts");

    await expect(createPostAction({}, postFormData())).rejects.toThrow(
      "REDIRECT:/juhong-ops/blog",
    );

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.createPost).toHaveBeenCalledWith(expect.anything(), {
      title: "New Post",
      slug: "new-post",
      category: "Manufacturing",
      excerpt: "Short excerpt",
      content: "Long content",
      coverImage: "/images/new-post.jpg",
      author: "Admin User",
      seoTitle: "New Post SEO",
      seoDescription: "SEO description",
      isPublished: true,
      publishedAt: "2026-07-02T00:00:00.000Z",
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/blog");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/blog/new-post");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/juhong-ops/blog");
  });

  test("updatePostAction updates existing post and revalidates old and new slugs", async () => {
    mocks.getPostById.mockResolvedValue(postRecord({ id: 8, slug: "old-post" }));
    mocks.updatePost.mockResolvedValue(postRecord({ id: 8, slug: "new-post" }));
    const { updatePostAction } = await import("./posts");

    await expect(updatePostAction(8, {}, postFormData())).rejects.toThrow(
      "REDIRECT:/juhong-ops/blog",
    );

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.updatePost).toHaveBeenCalledWith(expect.anything(), 8, expect.objectContaining({
      slug: "new-post",
    }));
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/blog/old-post");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/blog/new-post");
  });

  test("deletePostAction deletes post and revalidates blog paths", async () => {
    mocks.getPostById.mockResolvedValue(postRecord({ id: 9, slug: "deleted-post" }));
    const { deletePostAction } = await import("./posts");

    await expect(deletePostAction(9)).rejects.toThrow("REDIRECT:/juhong-ops/blog");

    expect(mocks.requireAdmin).toHaveBeenCalledOnce();
    expect(mocks.deletePost).toHaveBeenCalledWith(expect.anything(), 9);
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/blog/deleted-post");
  });
});

function postFormData() {
  const formData = new FormData();
  formData.set("title", "New Post");
  formData.set("slug", "new-post");
  formData.set("category", "Manufacturing");
  formData.set("excerpt", "Short excerpt");
  formData.set("content", "Long content");
  formData.set("coverImage", "/images/new-post.jpg");
  formData.set("author", "Admin User");
  formData.set("seoTitle", "New Post SEO");
  formData.set("seoDescription", "SEO description");
  formData.set("isPublished", "on");
  formData.set("publishedAt", "2026-07-02");
  return formData;
}

function postRecord(overrides: Partial<Post> = {}): Post {
  return {
    id: 1,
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
    createdAt: "2026-07-02T00:00:00.000Z",
    updatedAt: "2026-07-02T00:00:00.000Z",
    ...overrides,
  };
}
