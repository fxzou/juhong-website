import type { DbAdapter, DbValue } from "./adapter";
import type { Product, ProductInput } from "./types";

type ProductRow = {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  main_image: string;
  gallery_images: string;
  specifications: string;
  seo_title: string;
  seo_description: string;
  is_published: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export async function createProduct(
  db: DbAdapter,
  input: ProductInput,
): Promise<Product> {
  const now = new Date().toISOString();
  const result = await db.execute(
    `insert into products (
      title, slug, category, summary, description, main_image, gallery_images,
      specifications, seo_title, seo_description, is_published, sort_order,
      created_at, updated_at
    ) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    toParams(input, now, now),
  );

  const product = await getProductById(db, result.insertId ?? 0);
  if (!product) {
    throw new Error("Failed to create product");
  }
  return product;
}

export async function updateProduct(
  db: DbAdapter,
  id: number,
  input: ProductInput,
): Promise<Product> {
  const updatedAt = new Date().toISOString();
  await db.execute(
    `update products set
      title = ?, slug = ?, category = ?, summary = ?, description = ?,
      main_image = ?, gallery_images = ?, specifications = ?, seo_title = ?,
      seo_description = ?, is_published = ?, sort_order = ?, updated_at = ?
    where id = ?`,
    [...toProductFields(input), updatedAt, id],
  );

  const product = await getProductById(db, id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
}

export async function deleteProduct(db: DbAdapter, id: number): Promise<void> {
  await db.execute("delete from products where id = ?", [id]);
}

export async function listProducts(
  db: DbAdapter,
  filters: { query?: string; status?: "published" | "draft" } = {},
): Promise<Product[]> {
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

  const sql = `select * from products${
    where.length ? ` where ${where.join(" and ")}` : ""
  } order by sort_order asc, id asc`;

  return mapProducts(await db.query<ProductRow>(sql, params));
}

export async function listPublishedProducts(
  db: DbAdapter,
  limit?: number,
): Promise<Product[]> {
  const params: DbValue[] = [];
  let sql =
    "select * from products where is_published = 1 order by sort_order asc, id asc";

  if (limit !== undefined) {
    sql += " limit ?";
    params.push(limit);
  }

  return mapProducts(await db.query<ProductRow>(sql, params));
}

export async function getProductById(
  db: DbAdapter,
  id: number,
): Promise<Product | null> {
  const rows = await db.query<ProductRow>("select * from products where id = ?", [
    id,
  ]);
  return rows[0] ? mapProduct(rows[0]) : null;
}

export async function getPublishedProductBySlug(
  db: DbAdapter,
  slug: string,
): Promise<Product | null> {
  const rows = await db.query<ProductRow>(
    "select * from products where slug = ? and is_published = 1",
    [slug],
  );
  return rows[0] ? mapProduct(rows[0]) : null;
}

function toParams(
  input: ProductInput,
  createdAt?: string,
  updatedAt?: string,
): DbValue[] {
  const params = toProductFields(input);

  if (createdAt) params.push(createdAt);
  if (updatedAt) params.push(updatedAt);

  return params;
}

function toProductFields(input: ProductInput): DbValue[] {
  return [
    input.title,
    input.slug,
    input.category,
    input.summary,
    input.description,
    input.mainImage,
    JSON.stringify(input.galleryImages),
    JSON.stringify(input.specifications),
    input.seoTitle,
    input.seoDescription,
    input.isPublished ? 1 : 0,
    input.sortOrder,
  ];
}

function mapProducts(rows: ProductRow[]) {
  return rows.map(mapProduct);
}

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    summary: row.summary,
    description: row.description,
    mainImage: row.main_image,
    galleryImages: parseJson(row.gallery_images, []),
    specifications: parseJson(row.specifications, []),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    isPublished: Boolean(row.is_published),
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function parseJson<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}
