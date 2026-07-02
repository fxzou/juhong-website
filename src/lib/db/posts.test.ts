import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import type { DbAdapter } from "./adapter";
import {
  createPost,
  deletePost,
  getPublishedPostBySlug,
  listPosts,
  listPublishedPosts,
  updatePost,
} from "./posts";
import { seedInitialContent } from "./seed";
import { createSqliteAdapter } from "./sqlite";

describe("post repository", () => {
  let dir: string;
  let db: DbAdapter;

  beforeEach(async () => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-posts-"));
    db = createSqliteAdapter(join(dir, "site.sqlite"));
    await db.migrate();
  });

  afterEach(async () => {
    await db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("creates and lists only published posts newest first", async () => {
    await createPost(db, postInput({ title: "Draft", slug: "draft", isPublished: false }));
    await createPost(db, postInput({ title: "Old", slug: "old", publishedAt: "2026-01-01T00:00:00.000Z" }));
    await createPost(db, postInput({ title: "New", slug: "new", publishedAt: "2026-02-01T00:00:00.000Z" }));

    await expect(listPublishedPosts(db)).resolves.toMatchObject([
      { slug: "new" },
      { slug: "old" },
    ]);
  });

  test("returns published post by slug and hides drafts", async () => {
    await createPost(db, postInput({ title: "Draft", slug: "draft", isPublished: false }));
    await createPost(db, postInput({ title: "Live", slug: "live" }));

    await expect(getPublishedPostBySlug(db, "draft")).resolves.toBeNull();
    await expect(getPublishedPostBySlug(db, "live")).resolves.toMatchObject({
      title: "Live",
    });
  });

  test("updates and deletes post fields", async () => {
    const post = await createPost(db, postInput({ title: "Old", slug: "old", isPublished: false }));

    const updated = await updatePost(
      db,
      post.id,
      postInput({
        title: "New",
        slug: "new",
        category: "Updated",
        coverImage: "/images/blog.jpg",
        author: "Editor",
        seoTitle: "SEO",
        seoDescription: "SEO desc",
      }),
    );

    expect(updated).toMatchObject({
      title: "New",
      category: "Updated",
      coverImage: "/images/blog.jpg",
      author: "Editor",
    });

    await deletePost(db, post.id);

    await expect(listPosts(db)).resolves.toHaveLength(0);
  });

  test("seeds existing public blog content once", async () => {
    await seedInitialContent(db);
    await seedInitialContent(db);

    const posts = await listPublishedPosts(db);
    expect(posts.length).toBeGreaterThanOrEqual(6);
    expect(posts.map((post) => post.slug)).toContain(
      "future-sustainable-perfume-packaging",
    );
  });
});

function postInput(overrides: Partial<Parameters<typeof createPost>[1]> = {}) {
  return {
    title: "Post",
    slug: "post",
    category: "News",
    excerpt: "Short excerpt",
    content: "Long content",
    coverImage: "",
    author: "Admin",
    seoTitle: "",
    seoDescription: "",
    isPublished: true,
    publishedAt: "2026-01-01T00:00:00.000Z",
    ...overrides,
  };
}
