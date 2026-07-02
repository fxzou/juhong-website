import type { DbAdapter, DbValue } from "./adapter";
import type { Post, PostInput } from "./types";

type PostRow = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author: string;
  seo_title: string;
  seo_description: string;
  is_published: number;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export async function createPost(
  db: DbAdapter,
  input: PostInput,
): Promise<Post> {
  const now = new Date().toISOString();
  const result = await db.execute(
    `insert into posts (
      title, slug, category, excerpt, content, cover_image, author, seo_title,
      seo_description, is_published, published_at, created_at, updated_at
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [...toPostFields(input), now, now],
  );

  const post = await getPostById(db, result.insertId ?? 0);
  if (!post) {
    throw new Error("Failed to create post");
  }
  return post;
}

export async function updatePost(
  db: DbAdapter,
  id: number,
  input: PostInput,
): Promise<Post> {
  const updatedAt = new Date().toISOString();
  await db.execute(
    `update posts set
      title = ?, slug = ?, category = ?, excerpt = ?, content = ?,
      cover_image = ?, author = ?, seo_title = ?, seo_description = ?,
      is_published = ?, published_at = ?, updated_at = ?
    where id = ?`,
    [...toPostFields(input), updatedAt, id],
  );

  const post = await getPostById(db, id);
  if (!post) {
    throw new Error("Post not found");
  }
  return post;
}

export async function deletePost(db: DbAdapter, id: number): Promise<void> {
  await db.execute("delete from posts where id = ?", [id]);
}

export async function listPosts(
  db: DbAdapter,
  filters: { query?: string; status?: "published" | "draft" } = {},
): Promise<Post[]> {
  const where: string[] = [];
  const params: DbValue[] = [];

  if (filters.query?.trim()) {
    where.push("(title like ? or category like ?)");
    const q = `%${filters.query.trim()}%`;
    params.push(q, q);
  }

  if (filters.status === "published") {
    where.push("is_published = 1");
  } else if (filters.status === "draft") {
    where.push("is_published = 0");
  }

  const sql = `select * from posts${
    where.length ? ` where ${where.join(" and ")}` : ""
  } order by published_at desc, id desc`;

  return mapPosts(await db.query<PostRow>(sql, params));
}

export async function listPublishedPosts(
  db: DbAdapter,
  limit?: number,
): Promise<Post[]> {
  const params: DbValue[] = [];
  let sql =
    "select * from posts where is_published = 1 order by published_at desc, id desc";

  if (limit !== undefined) {
    sql += " limit ?";
    params.push(limit);
  }

  return mapPosts(await db.query<PostRow>(sql, params));
}

export async function getPostById(
  db: DbAdapter,
  id: number,
): Promise<Post | null> {
  const rows = await db.query<PostRow>("select * from posts where id = ?", [id]);
  return rows[0] ? mapPost(rows[0]) : null;
}

export async function getPublishedPostBySlug(
  db: DbAdapter,
  slug: string,
): Promise<Post | null> {
  const rows = await db.query<PostRow>(
    "select * from posts where slug = ? and is_published = 1",
    [slug],
  );
  return rows[0] ? mapPost(rows[0]) : null;
}

function toPostFields(input: PostInput): DbValue[] {
  return [
    input.title,
    input.slug,
    input.category,
    input.excerpt,
    input.content,
    input.coverImage,
    input.author,
    input.seoTitle,
    input.seoDescription,
    input.isPublished ? 1 : 0,
    input.publishedAt,
  ];
}

function mapPosts(rows: PostRow[]) {
  return rows.map(mapPost);
}

function mapPost(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image,
    author: row.author,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    isPublished: Boolean(row.is_published),
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
