# Trade Independent Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the current static perfume cap marketing site into a SQLite-backed foreign trade independent site with admin-managed products, admin-managed blog posts, product/blog detail pages, public inquiry submission, and admin inquiry review.

**Architecture:** Keep the existing Next.js App Router application. Add a server-only SQLite data layer, Server Actions for mutations, signed HTTP-only cookie admin authentication, public database-driven pages, and protected `/admin` CRUD pages. Preserve existing visual direction and migrate current hard-coded products/blogs into seed data.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, SQLite through `better-sqlite3`, Zod validation, Vitest for unit tests, Node `crypto` for cookie signing.

---

## File Structure

- Modify `package.json`: add `test` scripts and runtime/test dependencies.
- Create `vitest.config.ts`: Node test environment for server-only modules.
- Create `src/lib/db/connection.ts`: opens SQLite database and initializes schema.
- Create `src/lib/db/schema.ts`: SQL schema and seed coordination.
- Create `src/lib/db/seed.ts`: initial products and posts migrated from current hard-coded content.
- Create `src/lib/db/types.ts`: shared Product, Post, Inquiry, and input types.
- Create `src/lib/db/products.ts`: product repository helpers.
- Create `src/lib/db/posts.ts`: blog repository helpers.
- Create `src/lib/db/inquiries.ts`: inquiry repository helpers.
- Create `src/lib/db/dashboard.ts`: admin dashboard aggregate helpers.
- Create `src/lib/validation/product.ts`: Zod schemas and normalization for product forms.
- Create `src/lib/validation/post.ts`: Zod schemas and normalization for blog forms.
- Create `src/lib/validation/inquiry.ts`: Zod schemas and normalization for inquiry forms.
- Create `src/lib/auth/session.ts`: admin credential verification, cookie signing, and session helpers.
- Create `src/app/actions/inquiries.ts`: public inquiry Server Actions.
- Create `src/app/admin/actions/auth.ts`: login/logout Server Actions.
- Create `src/app/admin/actions/products.ts`: protected product Server Actions.
- Create `src/app/admin/actions/posts.ts`: protected blog Server Actions.
- Create `src/app/admin/actions/inquiries.ts`: protected inquiry status Server Actions.
- Create `src/components/InquiryForm.tsx`: reusable public inquiry form with inline state.
- Create `src/components/admin/AdminShell.tsx`: admin navigation shell.
- Create `src/components/admin/ProductForm.tsx`: admin product create/edit form.
- Create `src/components/admin/PostForm.tsx`: admin blog create/edit form.
- Create `src/app/admin/login/page.tsx`: admin login page.
- Create `src/app/admin/(protected)/layout.tsx`: protected admin layout.
- Create `src/app/admin/(protected)/page.tsx`: dashboard.
- Create `src/app/admin/(protected)/products/page.tsx`: product management list.
- Create `src/app/admin/(protected)/products/new/page.tsx`: new product page.
- Create `src/app/admin/(protected)/products/[id]/edit/page.tsx`: edit product page.
- Create `src/app/admin/(protected)/blog/page.tsx`: blog management list.
- Create `src/app/admin/(protected)/blog/new/page.tsx`: new blog post page.
- Create `src/app/admin/(protected)/blog/[id]/edit/page.tsx`: edit blog post page.
- Create `src/app/admin/(protected)/inquiries/page.tsx`: inquiry list.
- Create `src/app/admin/(protected)/inquiries/[id]/page.tsx`: inquiry detail.
- Modify `src/app/page.tsx`: read featured products from SQLite.
- Modify `src/app/products/page.tsx`: read published products from SQLite.
- Create `src/app/products/[slug]/page.tsx`: public product detail page.
- Modify `src/app/blog/page.tsx`: read published posts from SQLite.
- Create `src/app/blog/[slug]/page.tsx`: public blog detail page.
- Modify `src/app/contact/page.tsx`: use persistent inquiry form.
- Modify `src/components/ContactForm.tsx`: replace alert-only behavior by rendering `InquiryForm`.
- Modify `src/app/sitemap.ts`: include published products and posts.
- Create tests under `src/lib/**/*.test.ts`.

## Guardrails

- Do not revert unrelated dirty work already present in the repository.
- Keep SQLite access in server-only files. Do not import database modules into Client Components.
- Every production behavior added below starts with a failing Vitest test unless the step is pure UI layout or package installation.
- Admin write actions must call the auth helper internally.
- Public pages must only show `is_published = 1` records.
- Existing products and blog posts must be present as seed data so the site remains populated after migration.

---

### Task 1: Add Test And Data Dependencies

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`

- [ ] **Step 1: Install dependencies**

Run:

```bash
npm install better-sqlite3 zod
npm install -D vitest @types/better-sqlite3
```

Expected: `package.json` and `package-lock.json` include `better-sqlite3`, `zod`, `vitest`, and `@types/better-sqlite3`.

- [ ] **Step 2: Add test scripts**

Update `package.json` scripts to include:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest",
    "test:run": "vitest run"
  }
}
```

- [ ] **Step 3: Add Vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    clearMocks: true,
  },
});
```

- [ ] **Step 4: Run verification**

Run:

```bash
npm run test:run
```

Expected: Vitest starts successfully and reports no test files yet.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "test: add vitest and sqlite dependencies"
```

---

### Task 2: Build SQLite Schema Initialization

**Files:**
- Create: `src/lib/db/schema.ts`
- Create: `src/lib/db/connection.ts`
- Create: `src/lib/db/types.ts`
- Test: `src/lib/db/schema.test.ts`

- [ ] **Step 1: Write failing schema test**

Create `src/lib/db/schema.test.ts`:

```ts
import Database from "better-sqlite3";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { initializeSchema } from "./schema";

describe("initializeSchema", () => {
  let dir: string;
  let db: Database.Database;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-db-"));
    db = new Database(join(dir, "site.sqlite"));
  });

  afterEach(() => {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("creates products, posts, and inquiries tables", () => {
    initializeSchema(db);

    const tables = db
      .prepare("select name from sqlite_master where type = 'table' order by name")
      .all()
      .map((row) => (row as { name: string }).name);

    expect(tables).toContain("products");
    expect(tables).toContain("posts");
    expect(tables).toContain("inquiries");
  });

  test("enforces unique slugs for products and posts", () => {
    initializeSchema(db);

    db.prepare("insert into products (title, slug, is_published, sort_order, created_at, updated_at) values (?, ?, 1, 1, ?, ?)").run("A", "same", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z");
    expect(() => {
      db.prepare("insert into products (title, slug, is_published, sort_order, created_at, updated_at) values (?, ?, 1, 2, ?, ?)").run("B", "same", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z");
    }).toThrow();

    db.prepare("insert into posts (title, slug, is_published, published_at, created_at, updated_at) values (?, ?, 1, ?, ?, ?)").run("A", "post", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z");
    expect(() => {
      db.prepare("insert into posts (title, slug, is_published, published_at, created_at, updated_at) values (?, ?, 1, ?, ?, ?)").run("B", "post", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z", "2026-06-13T00:00:00.000Z");
    }).toThrow();
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run:

```bash
npm run test:run -- src/lib/db/schema.test.ts
```

Expected: FAIL because `./schema` does not exist.

- [ ] **Step 3: Add shared DB types**

Create `src/lib/db/types.ts`:

```ts
export type Product = {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  mainImage: string;
  galleryImages: string[];
  specifications: Array<{ label: string; value: string }>;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type InquiryStatus = "new" | "handled";

export type Inquiry = {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  productInterest: string;
  quantity: string;
  message: string;
  sourcePath: string;
  productId: number | null;
  productTitle: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
};
```

- [ ] **Step 4: Implement schema initializer**

Create `src/lib/db/schema.ts`:

```ts
import type Database from "better-sqlite3";

export function initializeSchema(db: Database.Database) {
  db.exec(`
    create table if not exists products (
      id integer primary key autoincrement,
      title text not null,
      slug text not null unique,
      category text not null default '',
      summary text not null default '',
      description text not null default '',
      main_image text not null default '',
      gallery_images text not null default '[]',
      specifications text not null default '[]',
      seo_title text not null default '',
      seo_description text not null default '',
      is_published integer not null default 0,
      sort_order integer not null default 0,
      created_at text not null,
      updated_at text not null
    );

    create table if not exists posts (
      id integer primary key autoincrement,
      title text not null,
      slug text not null unique,
      category text not null default '',
      excerpt text not null default '',
      content text not null default '',
      cover_image text not null default '',
      author text not null default '',
      seo_title text not null default '',
      seo_description text not null default '',
      is_published integer not null default 0,
      published_at text not null,
      created_at text not null,
      updated_at text not null
    );

    create table if not exists inquiries (
      id integer primary key autoincrement,
      name text not null,
      email text not null,
      company text not null default '',
      phone text not null default '',
      product_interest text not null default '',
      quantity text not null default '',
      message text not null,
      source_path text not null default '',
      product_id integer,
      product_title text not null default '',
      status text not null default 'new' check (status in ('new', 'handled')),
      created_at text not null,
      updated_at text not null
    );

    create index if not exists idx_products_published_sort on products (is_published, sort_order, id);
    create index if not exists idx_posts_published_date on posts (is_published, published_at, id);
    create index if not exists idx_inquiries_status_created on inquiries (status, created_at);
  `);
}
```

- [ ] **Step 5: Implement connection helper**

Create `src/lib/db/connection.ts`:

```ts
import "server-only";

import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { initializeSchema } from "./schema";

let cached: Database.Database | null = null;

export function getDatabasePath() {
  return process.env.PERFUMECAPS_DB_PATH || join(process.cwd(), "data", "site.sqlite");
}

export function createDatabase(filePath = getDatabasePath()) {
  mkdirSync(dirname(filePath), { recursive: true });
  const db = new Database(filePath);
  db.pragma("journal_mode = WAL");
  initializeSchema(db);
  return db;
}

export function getDatabase() {
  if (!cached) {
    cached = createDatabase();
  }

  return cached;
}
```

- [ ] **Step 6: Run test and verify pass**

Run:

```bash
npm run test:run -- src/lib/db/schema.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/lib/db/schema.test.ts src/lib/db/schema.ts src/lib/db/connection.ts src/lib/db/types.ts
git commit -m "feat: add sqlite schema"
```

---

### Task 3: Add Product Repository And Seed Data

**Files:**
- Create: `src/lib/db/products.ts`
- Create: `src/lib/db/seed.ts`
- Test: `src/lib/db/products.test.ts`
- Modify: `src/lib/db/connection.ts`

- [ ] **Step 1: Write failing product repository tests**

Create `src/lib/db/products.test.ts` with tests for `createProduct`, `updateProduct`, `listPublishedProducts`, `getPublishedProductBySlug`, and `seedInitialContent`.

```ts
import Database from "better-sqlite3";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { initializeSchema } from "./schema";
import { createProduct, getPublishedProductBySlug, listPublishedProducts, updateProduct } from "./products";
import { seedInitialContent } from "./seed";

describe("product repository", () => {
  let dir: string;
  let db: Database.Database;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-products-"));
    db = new Database(join(dir, "site.sqlite"));
    initializeSchema(db);
  });

  afterEach(() => {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("creates and lists only published products ordered by sort order", () => {
    createProduct(db, { title: "Hidden", slug: "hidden", category: "Test", summary: "Hidden", description: "Hidden", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: false, sortOrder: 1 });
    createProduct(db, { title: "Shown B", slug: "shown-b", category: "Test", summary: "B", description: "B", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: true, sortOrder: 2 });
    createProduct(db, { title: "Shown A", slug: "shown-a", category: "Test", summary: "A", description: "A", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: true, sortOrder: 1 });

    expect(listPublishedProducts(db).map((product) => product.slug)).toEqual(["shown-a", "shown-b"]);
  });

  test("returns published product by slug and hides drafts", () => {
    createProduct(db, { title: "Draft", slug: "draft", category: "Test", summary: "Draft", description: "Draft", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: false, sortOrder: 1 });
    createProduct(db, { title: "Live", slug: "live", category: "Test", summary: "Live", description: "Live", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: true, sortOrder: 2 });

    expect(getPublishedProductBySlug(db, "draft")).toBeNull();
    expect(getPublishedProductBySlug(db, "live")?.title).toBe("Live");
  });

  test("updates product fields", () => {
    const product = createProduct(db, { title: "Old", slug: "old", category: "Test", summary: "Old", description: "Old", mainImage: "", galleryImages: [], specifications: [], seoTitle: "", seoDescription: "", isPublished: false, sortOrder: 1 });

    updateProduct(db, product.id, { title: "New", slug: "new", category: "Updated", summary: "New", description: "New", mainImage: "/images/product.jpg", galleryImages: ["/images/a.jpg"], specifications: [{ label: "MOQ", value: "500 pcs" }], seoTitle: "SEO", seoDescription: "SEO desc", isPublished: true, sortOrder: 5 });

    expect(getPublishedProductBySlug(db, "new")).toMatchObject({
      title: "New",
      category: "Updated",
      mainImage: "/images/product.jpg",
      galleryImages: ["/images/a.jpg"],
      specifications: [{ label: "MOQ", value: "500 pcs" }],
    });
  });

  test("seeds existing public product content once", () => {
    seedInitialContent(db);
    seedInitialContent(db);

    const products = listPublishedProducts(db);
    expect(products.length).toBeGreaterThanOrEqual(6);
    expect(products.map((product) => product.slug)).toContain("luxury-custom-caps");
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run:

```bash
npm run test:run -- src/lib/db/products.test.ts
```

Expected: FAIL because `products.ts` and `seed.ts` do not exist.

- [ ] **Step 3: Implement product repository**

Create `src/lib/db/products.ts` with row mapping, CRUD helpers, and published-only readers.

Required exported functions:

```ts
export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
export function createProduct(db: Database.Database, input: ProductInput): Product;
export function updateProduct(db: Database.Database, id: number, input: ProductInput): Product;
export function deleteProduct(db: Database.Database, id: number): void;
export function listProducts(db: Database.Database, filters?: { query?: string; status?: "published" | "draft" }): Product[];
export function listPublishedProducts(db: Database.Database, limit?: number): Product[];
export function getProductById(db: Database.Database, id: number): Product | null;
export function getPublishedProductBySlug(db: Database.Database, slug: string): Product | null;
```

Use `JSON.stringify` for `gallery_images` and `specifications`, and parse them back in the mapper. Store booleans as `0` and `1`.

- [ ] **Step 4: Implement initial seed data**

Create `src/lib/db/seed.ts`. Seed at least the six current product categories:

```ts
const initialProducts = [
  { title: "Luxury Custom Caps", slug: "luxury-custom-caps", category: "Custom Caps", summary: "Bespoke designs crafted to match your brand identity.", mainImage: "/images/product-luxury.jpg" },
  { title: "Universal Classic Caps", slug: "universal-classic-caps", category: "Universal Caps", summary: "Ready-to-ship standard designs compatible with most perfume bottle necks.", mainImage: "/images/product-universal.jpg" },
  { title: "Premium Finishes", slug: "premium-finishes", category: "Surface Finishes", summary: "Gold, silver, rose gold, matte, glossy, and custom color finishing options.", mainImage: "/images/product-finishes.jpg" },
  { title: "Crystal & Glass Accent Caps", slug: "crystal-glass-accent-caps", category: "Luxury Caps", summary: "Zinc alloy caps combined with crystal or glass elements.", mainImage: "/images/product-crystal.jpg" },
  { title: "Magnetic Closure Caps", slug: "magnetic-closure-caps", category: "Functional Caps", summary: "Premium caps with smooth magnetic closure mechanisms.", mainImage: "/images/product-magnetic.jpg" },
  { title: "Eco-Friendly Options", slug: "eco-friendly-options", category: "Sustainable Caps", summary: "Recycled zinc alloy options and more sustainable finishing choices.", mainImage: "/images/product-eco.jpg" }
];
```

Each seeded product must include a useful `description`, specifications such as MOQ/sample lead time/material, `isPublished: true`, and stable `sortOrder`.

- [ ] **Step 5: Wire seed into database creation**

Modify `src/lib/db/connection.ts` to call `seedInitialContent(db)` after `initializeSchema(db)`.

- [ ] **Step 6: Run product tests**

Run:

```bash
npm run test:run -- src/lib/db/products.test.ts src/lib/db/schema.test.ts
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/lib/db/products.ts src/lib/db/seed.ts src/lib/db/connection.ts src/lib/db/products.test.ts
git commit -m "feat: add product repository and seed data"
```

---

### Task 4: Add Blog Repository And Seed Data

**Files:**
- Create: `src/lib/db/posts.ts`
- Modify: `src/lib/db/seed.ts`
- Test: `src/lib/db/posts.test.ts`

- [ ] **Step 1: Write failing blog repository tests**

Create `src/lib/db/posts.test.ts` with tests that mirror the product tests:

```ts
import Database from "better-sqlite3";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { initializeSchema } from "./schema";
import { createPost, getPublishedPostBySlug, listPublishedPosts, updatePost } from "./posts";
import { seedInitialContent } from "./seed";

describe("post repository", () => {
  let dir: string;
  let db: Database.Database;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-posts-"));
    db = new Database(join(dir, "site.sqlite"));
    initializeSchema(db);
  });

  afterEach(() => {
    db.close();
    rmSync(dir, { recursive: true, force: true });
  });

  test("creates and lists only published posts newest first", () => {
    createPost(db, { title: "Draft", slug: "draft", category: "News", excerpt: "Draft", content: "Draft", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: false, publishedAt: "2026-01-01T00:00:00.000Z" });
    createPost(db, { title: "Old", slug: "old", category: "News", excerpt: "Old", content: "Old", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: true, publishedAt: "2026-01-01T00:00:00.000Z" });
    createPost(db, { title: "New", slug: "new", category: "News", excerpt: "New", content: "New", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: true, publishedAt: "2026-02-01T00:00:00.000Z" });

    expect(listPublishedPosts(db).map((post) => post.slug)).toEqual(["new", "old"]);
  });

  test("returns published post by slug and hides drafts", () => {
    createPost(db, { title: "Draft", slug: "draft", category: "News", excerpt: "Draft", content: "Draft", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: false, publishedAt: "2026-01-01T00:00:00.000Z" });
    createPost(db, { title: "Live", slug: "live", category: "News", excerpt: "Live", content: "Live", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: true, publishedAt: "2026-01-01T00:00:00.000Z" });

    expect(getPublishedPostBySlug(db, "draft")).toBeNull();
    expect(getPublishedPostBySlug(db, "live")?.title).toBe("Live");
  });

  test("updates post fields", () => {
    const post = createPost(db, { title: "Old", slug: "old", category: "News", excerpt: "Old", content: "Old", coverImage: "", author: "Admin", seoTitle: "", seoDescription: "", isPublished: false, publishedAt: "2026-01-01T00:00:00.000Z" });
    updatePost(db, post.id, { title: "New", slug: "new", category: "Updated", excerpt: "New", content: "Long content", coverImage: "/images/blog.jpg", author: "Editor", seoTitle: "SEO", seoDescription: "SEO desc", isPublished: true, publishedAt: "2026-02-01T00:00:00.000Z" });

    expect(getPublishedPostBySlug(db, "new")).toMatchObject({
      title: "New",
      category: "Updated",
      coverImage: "/images/blog.jpg",
      author: "Editor",
    });
  });

  test("seeds existing public blog content once", () => {
    seedInitialContent(db);
    seedInitialContent(db);

    const posts = listPublishedPosts(db);
    expect(posts.length).toBeGreaterThanOrEqual(6);
    expect(posts.map((post) => post.slug)).toContain("future-sustainable-perfume-packaging");
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run:

```bash
npm run test:run -- src/lib/db/posts.test.ts
```

Expected: FAIL because `posts.ts` does not exist.

- [ ] **Step 3: Implement post repository**

Create `src/lib/db/posts.ts` with exported functions:

```ts
export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt">;
export function createPost(db: Database.Database, input: PostInput): Post;
export function updatePost(db: Database.Database, id: number, input: PostInput): Post;
export function deletePost(db: Database.Database, id: number): void;
export function listPosts(db: Database.Database, filters?: { query?: string; status?: "published" | "draft" }): Post[];
export function listPublishedPosts(db: Database.Database, limit?: number): Post[];
export function getPostById(db: Database.Database, id: number): Post | null;
export function getPublishedPostBySlug(db: Database.Database, slug: string): Post | null;
```

- [ ] **Step 4: Extend seed data with current blog posts**

Add six seeded blog posts to `src/lib/db/seed.ts` using the existing slugs and images from `src/app/blog/page.tsx`, including:

- `future-sustainable-perfume-packaging`
- `zinc-alloy-vs-other-materials`
- `2025-perfume-cap-design-trends`
- `choose-right-perfume-cap`
- `manufacturing-process-raw-to-finished`
- `metal-finishing-plating-techniques`

Each seeded post must include excerpt, content, category, author, cover image, `isPublished: true`, and `publishedAt`.

- [ ] **Step 5: Run blog tests**

Run:

```bash
npm run test:run -- src/lib/db/posts.test.ts src/lib/db/products.test.ts src/lib/db/schema.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/db/posts.ts src/lib/db/seed.ts src/lib/db/posts.test.ts
git commit -m "feat: add blog repository and seed data"
```

---

### Task 5: Add Inquiry Validation And Repository

**Files:**
- Create: `src/lib/validation/inquiry.ts`
- Create: `src/lib/db/inquiries.ts`
- Test: `src/lib/db/inquiries.test.ts`

- [ ] **Step 1: Write failing inquiry tests**

Create `src/lib/db/inquiries.test.ts`:

```ts
import Database from "better-sqlite3";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { initializeSchema } from "./schema";
import { createInquiry, getInquiryById, listInquiries, updateInquiryStatus } from "./inquiries";
import { parseInquiryInput } from "../validation/inquiry";

describe("inquiries", () => {
  let dir: string;
  let db: Database.Database;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "perfumecaps-inquiries-"));
    db = new Database(join(dir, "site.sqlite"));
    initializeSchema(db);
  });

  afterEach(() => {
    db.close();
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

  test("creates inquiry as new and lists newest first", () => {
    createInquiry(db, { name: "Alice", email: "a@example.com", company: "", phone: "", productInterest: "Caps", quantity: "500", message: "Need quote", sourcePath: "/contact", productId: null, productTitle: "" });
    createInquiry(db, { name: "Bob", email: "b@example.com", company: "", phone: "", productInterest: "Luxury", quantity: "1000", message: "Need sample", sourcePath: "/products/luxury", productId: 1, productTitle: "Luxury Custom Caps" });

    const inquiries = listInquiries(db);
    expect(inquiries[0].name).toBe("Bob");
    expect(inquiries[0].status).toBe("new");
  });

  test("updates inquiry status", () => {
    const inquiry = createInquiry(db, { name: "Alice", email: "a@example.com", company: "", phone: "", productInterest: "", quantity: "", message: "Need quote", sourcePath: "/contact", productId: null, productTitle: "" });

    updateInquiryStatus(db, inquiry.id, "handled");

    expect(getInquiryById(db, inquiry.id)?.status).toBe("handled");
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run:

```bash
npm run test:run -- src/lib/db/inquiries.test.ts
```

Expected: FAIL because validation and repository modules do not exist.

- [ ] **Step 3: Implement inquiry validation**

Create `src/lib/validation/inquiry.ts`:

```ts
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(180),
  company: z.string().trim().max(180).optional().default(""),
  phone: z.string().trim().max(80).optional().default(""),
  productInterest: z.string().trim().max(180).optional().default(""),
  quantity: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(1, "Message is required").max(3000),
  sourcePath: z.string().trim().max(300).optional().default(""),
  productId: z.coerce.number().int().positive().nullable().optional().default(null),
  productTitle: z.string().trim().max(180).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export function parseInquiryInput(input: Record<string, unknown>) {
  const parsed = inquirySchema.safeParse(input);

  if (parsed.success) {
    return { success: true as const, data: parsed.data };
  }

  return {
    success: false as const,
    errors: parsed.error.flatten().fieldErrors,
  };
}
```

- [ ] **Step 4: Implement inquiry repository**

Create `src/lib/db/inquiries.ts` with exported functions:

```ts
export type InquiryInput = Omit<Inquiry, "id" | "status" | "createdAt" | "updatedAt">;
export function createInquiry(db: Database.Database, input: InquiryInput): Inquiry;
export function listInquiries(db: Database.Database, status?: InquiryStatus): Inquiry[];
export function getInquiryById(db: Database.Database, id: number): Inquiry | null;
export function updateInquiryStatus(db: Database.Database, id: number, status: InquiryStatus): Inquiry;
```

Map snake_case columns to camelCase fields. Sort by `created_at desc, id desc`.

- [ ] **Step 5: Run inquiry tests**

Run:

```bash
npm run test:run -- src/lib/db/inquiries.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/validation/inquiry.ts src/lib/db/inquiries.ts src/lib/db/inquiries.test.ts
git commit -m "feat: add inquiry persistence"
```

---

### Task 6: Add Admin Session Authentication

**Files:**
- Create: `src/lib/auth/session.ts`
- Test: `src/lib/auth/session.test.ts`
- Create: `src/app/admin/actions/auth.ts`
- Create: `src/app/admin/login/page.tsx`

- [ ] **Step 1: Write failing session tests**

Create `src/lib/auth/session.test.ts`:

```ts
import { describe, expect, test, vi } from "vitest";
import { createSessionValue, verifySessionValue, verifyAdminCredentials } from "./session";

describe("admin session", () => {
  test("verifies configured admin credentials", () => {
    vi.stubEnv("ADMIN_USERNAME", "admin");
    vi.stubEnv("ADMIN_PASSWORD", "secret");

    expect(verifyAdminCredentials("admin", "secret")).toBe(true);
    expect(verifyAdminCredentials("admin", "wrong")).toBe(false);
  });

  test("signs and verifies session cookie values", () => {
    vi.stubEnv("AUTH_SECRET", "test-secret");

    const value = createSessionValue("admin");

    expect(verifySessionValue(value)).toEqual({ username: "admin" });
    expect(verifySessionValue(`${value}tampered`)).toBeNull();
  });
});
```

- [ ] **Step 2: Run test and verify failure**

Run:

```bash
npm run test:run -- src/lib/auth/session.test.ts
```

Expected: FAIL because `session.ts` does not exist.

- [ ] **Step 3: Implement session helpers**

Create `src/lib/auth/session.ts`:

```ts
import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_SESSION_COOKIE = "perfumecaps_admin";

function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is required for admin authentication");
  }
  return secret;
}

function sign(payload: string) {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

export function verifyAdminCredentials(username: string, password: string) {
  return username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD;
}

export function createSessionValue(username: string) {
  const payload = Buffer.from(JSON.stringify({ username, createdAt: Date.now() })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifySessionValue(value: string) {
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;

  const expected = sign(payload);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;

  const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { username?: string };
  return typeof parsed.username === "string" ? { username: parsed.username } : null;
}

export async function getAdminSession() {
  const store = await cookies();
  const value = store.get(ADMIN_SESSION_COOKIE)?.value;
  return value ? verifySessionValue(value) : null;
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
```

- [ ] **Step 4: Add login/logout Server Actions**

Create `src/app/admin/actions/auth.ts` with `"use server"`, a `loginAction` that validates credentials, sets `ADMIN_SESSION_COOKIE` as `httpOnly`, `sameSite: "lax"`, `path: "/"`, and redirects to `/admin`; and a `logoutAction` that deletes the cookie and redirects to `/admin/login`.

- [ ] **Step 5: Add login page**

Create `src/app/admin/login/page.tsx` with a simple login form posting to `loginAction`. Use existing restrained site styling, not marketing hero styling.

- [ ] **Step 6: Run tests and lint**

Run:

```bash
npm run test:run -- src/lib/auth/session.test.ts
npm run lint
```

Expected: PASS and lint succeeds.

- [ ] **Step 7: Commit**

```bash
git add src/lib/auth/session.ts src/lib/auth/session.test.ts src/app/admin/actions/auth.ts src/app/admin/login/page.tsx
git commit -m "feat: add admin authentication"
```

---

### Task 7: Add Product And Blog Form Validation

**Files:**
- Create: `src/lib/validation/product.ts`
- Create: `src/lib/validation/post.ts`
- Test: `src/lib/validation/product.test.ts`
- Test: `src/lib/validation/post.test.ts`

- [ ] **Step 1: Write failing validation tests**

Create tests proving:

- product title and slug are required
- post title and slug are required
- slug accepts lowercase letters, numbers, and hyphens
- invalid slug returns a field error
- specification textarea lines such as `MOQ: 500 pcs` normalize to `{ label: "MOQ", value: "500 pcs" }`

- [ ] **Step 2: Run tests and verify failure**

Run:

```bash
npm run test:run -- src/lib/validation/product.test.ts src/lib/validation/post.test.ts
```

Expected: FAIL because validation modules do not exist.

- [ ] **Step 3: Implement validation modules**

Create `parseProductForm(input)` and `parsePostForm(input)` functions returning:

```ts
type ParseResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<string, string[] | undefined> };
```

Use Zod. Product normalized output must match `ProductInput`. Post normalized output must match `PostInput`.

- [ ] **Step 4: Run validation tests**

Run:

```bash
npm run test:run -- src/lib/validation/product.test.ts src/lib/validation/post.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/validation/product.ts src/lib/validation/post.ts src/lib/validation/product.test.ts src/lib/validation/post.test.ts
git commit -m "feat: add admin form validation"
```

---

### Task 8: Add Public Inquiry Server Action And Form

**Files:**
- Create: `src/app/actions/inquiries.ts`
- Create: `src/components/InquiryForm.tsx`
- Modify: `src/components/ContactForm.tsx`
- Modify: `src/app/contact/page.tsx`

- [ ] **Step 1: Write failing action mapping test**

Create `src/app/actions/inquiries.test.ts` for a pure exported helper named `formDataToInquiryInput(formData)`. The test must prove `name`, `email`, `message`, `sourcePath`, `productId`, and `productTitle` are copied from `FormData` into the object passed to `parseInquiryInput`.

- [ ] **Step 2: Implement public inquiry action**

Create `src/app/actions/inquiries.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { getDatabase } from "@/lib/db/connection";
import { createInquiry } from "@/lib/db/inquiries";
import { parseInquiryInput } from "@/lib/validation/inquiry";

export type InquiryFormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
};

export function formDataToInquiryInput(formData: FormData) {
  return {
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    phone: formData.get("phone"),
    productInterest: formData.get("productInterest"),
    quantity: formData.get("quantity"),
    message: formData.get("message"),
    sourcePath: formData.get("sourcePath"),
    productId: formData.get("productId") || null,
    productTitle: formData.get("productTitle"),
  };
}

export async function submitInquiryAction(_state: InquiryFormState, formData: FormData): Promise<InquiryFormState> {
  const parsed = parseInquiryInput(formDataToInquiryInput(formData));

  if (!parsed.success) {
    return { ok: false, message: "Please check the highlighted fields.", errors: parsed.errors };
  }

  createInquiry(getDatabase(), parsed.data);
  revalidatePath("/admin/inquiries");
  return { ok: true, message: "Thank you. Your inquiry has been submitted." };
}
```

- [ ] **Step 3: Implement `InquiryForm` client component**

Use `useActionState(submitInquiryAction, initialState)`. Render inline success/error text. Include hidden `sourcePath`, `productId`, and `productTitle` props.

- [ ] **Step 4: Replace contact form alert**

Change `src/components/ContactForm.tsx` to render `InquiryForm` or update `src/app/contact/page.tsx` to import `InquiryForm` directly. Remove the `alert()`-only submit behavior.

- [ ] **Step 5: Run lint**

Run:

```bash
npm run lint
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/app/actions/inquiries.ts src/components/InquiryForm.tsx src/components/ContactForm.tsx src/app/contact/page.tsx
git commit -m "feat: persist public inquiries"
```

---

### Task 9: Convert Public Product Pages To SQLite

**Files:**
- Modify: `src/app/products/page.tsx`
- Create: `src/app/products/[slug]/page.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Update product listing**

Replace hard-coded product arrays in `src/app/products/page.tsx` with `listPublishedProducts(getDatabase())`. Keep existing card layout. Each card links to `/products/${product.slug}` and has a secondary inquiry CTA.

- [ ] **Step 2: Add product detail page**

Create `src/app/products/[slug]/page.tsx`:

- fetch product by slug with `getPublishedProductBySlug`
- call `notFound()` for missing/unpublished records
- export `generateMetadata`
- render title, summary, main image, gallery, description, specifications, and `InquiryForm`
- include product JSON-LD script

- [ ] **Step 3: Update home featured products**

In `src/app/page.tsx`, replace the local featured product array with `listPublishedProducts(getDatabase(), 3)`.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: both pass and `/products/[slug]` builds.

- [ ] **Step 5: Commit**

```bash
git add src/app/products/page.tsx src/app/products/[slug]/page.tsx src/app/page.tsx
git commit -m "feat: add database-backed product pages"
```

---

### Task 10: Convert Public Blog Pages To SQLite

**Files:**
- Modify: `src/app/blog/page.tsx`
- Create: `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Update blog listing**

Replace hard-coded blog post arrays in `src/app/blog/page.tsx` with `listPublishedPosts(getDatabase())`. Keep the existing hero, filter bar, three-column card grid, cover image, category pill, date, author, excerpt, and `Read More` link structure.

- [ ] **Step 2: Add blog detail page**

Create `src/app/blog/[slug]/page.tsx`:

- fetch post by slug with `getPublishedPostBySlug`
- call `notFound()` for missing/unpublished records
- export `generateMetadata`
- render title, cover, category, author, date, content, and recent posts
- include BlogPosting JSON-LD script

- [ ] **Step 3: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/blog/page.tsx src/app/blog/[slug]/page.tsx
git commit -m "feat: add database-backed blog pages"
```

---

### Task 11: Add Protected Admin Shell And Dashboard

**Files:**
- Create: `src/components/admin/AdminShell.tsx`
- Create: `src/lib/db/dashboard.ts`
- Create: `src/app/admin/layout.tsx`
- Create: `src/app/admin/page.tsx`
- Test: `src/lib/db/dashboard.test.ts`

- [ ] **Step 1: Write failing dashboard aggregate test**

Test that dashboard counts total products, total posts, new inquiries, and returns recent inquiries.

- [ ] **Step 2: Implement dashboard helper**

Create `getDashboardStats(db)` in `src/lib/db/dashboard.ts`.

- [ ] **Step 3: Create protected admin layout**

`src/app/admin/layout.tsx` must call `requireAdmin()` except for `/admin/login`. Because nested layouts apply to login if placed directly under `/admin`, keep login outside the protected layout by using route groups:

- Move protected admin pages under `src/app/admin/(protected)/...`
- Keep `src/app/admin/login/page.tsx` outside the protected group

Use route group files so URLs remain `/admin`, `/admin/products`, and so on.

- [ ] **Step 4: Create dashboard page**

`src/app/admin/(protected)/page.tsx` renders dashboard cards and recent inquiry links.

- [ ] **Step 5: Run tests and build**

Run:

```bash
npm run test:run -- src/lib/db/dashboard.test.ts
npm run build
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/admin/AdminShell.tsx src/lib/db/dashboard.ts src/lib/db/dashboard.test.ts src/app/admin
git commit -m "feat: add admin dashboard"
```

---

### Task 12: Add Admin Product CRUD

**Files:**
- Create: `src/app/admin/actions/products.ts`
- Create: `src/components/admin/ProductForm.tsx`
- Create: `src/app/admin/(protected)/products/page.tsx`
- Create: `src/app/admin/(protected)/products/new/page.tsx`
- Create: `src/app/admin/(protected)/products/[id]/edit/page.tsx`

- [ ] **Step 1: Implement protected product actions**

Actions:

- `createProductAction`
- `updateProductAction`
- `deleteProductAction`
- `toggleProductPublishedAction`

Each action must call `requireAdmin()`, parse form input with `parseProductForm`, mutate through repository helpers, and `revalidatePath` for `/products`, `/admin/products`, and affected detail pages.

- [ ] **Step 2: Implement product form component**

`ProductForm` renders fields for title, slug, category, summary, description, main image path, gallery image paths, specifications textarea, SEO title, SEO description, publish checkbox, and sort order.

Use text path inputs for images in this task. File upload controls are implemented only in Task 15.

- [ ] **Step 3: Implement product admin pages**

List page supports query and status search params. New/edit pages render `ProductForm`. Delete and publish buttons post to actions.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/actions/products.ts src/components/admin/ProductForm.tsx src/app/admin/'(protected)'/products
git commit -m "feat: add admin product management"
```

---

### Task 13: Add Admin Blog CRUD

**Files:**
- Create: `src/app/admin/actions/posts.ts`
- Create: `src/components/admin/PostForm.tsx`
- Create: `src/app/admin/(protected)/blog/page.tsx`
- Create: `src/app/admin/(protected)/blog/new/page.tsx`
- Create: `src/app/admin/(protected)/blog/[id]/edit/page.tsx`

- [ ] **Step 1: Implement protected blog actions**

Actions:

- `createPostAction`
- `updatePostAction`
- `deletePostAction`
- `togglePostPublishedAction`

Each action must call `requireAdmin()`, parse form input with `parsePostForm`, mutate through repository helpers, and `revalidatePath` for `/blog`, `/admin/blog`, and affected detail pages.

- [ ] **Step 2: Implement post form component**

`PostForm` renders title, slug, category, excerpt, content textarea, cover image path, author, SEO title, SEO description, publish checkbox, and published date.

- [ ] **Step 3: Implement blog admin pages**

List page supports query and status search params. New/edit pages render `PostForm`. Delete and publish buttons post to actions.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/actions/posts.ts src/components/admin/PostForm.tsx src/app/admin/'(protected)'/blog
git commit -m "feat: add admin blog management"
```

---

### Task 14: Add Admin Inquiry Review

**Files:**
- Create: `src/app/admin/actions/inquiries.ts`
- Create: `src/app/admin/(protected)/inquiries/page.tsx`
- Create: `src/app/admin/(protected)/inquiries/[id]/page.tsx`

- [ ] **Step 1: Implement protected inquiry action**

Create `updateInquiryStatusAction(formData)` that calls `requireAdmin()`, validates `id` and `status`, calls `updateInquiryStatus`, and revalidates `/admin` and `/admin/inquiries`.

- [ ] **Step 2: Implement inquiry list**

`/admin/inquiries` reads optional `status` search param and renders newest inquiries first. Show customer name, email, product title or product interest, status, and created date.

- [ ] **Step 3: Implement inquiry detail**

`/admin/inquiries/[id]` renders full customer details, source path, product snapshot, message, and a button to toggle status.

- [ ] **Step 4: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/admin/actions/inquiries.ts src/app/admin/'(protected)'/inquiries
git commit -m "feat: add admin inquiry review"
```

---

### Task 15: Add Local Image Upload Support

**Files:**
- Create: `src/app/admin/actions/uploads.ts`
- Modify: `src/components/admin/ProductForm.tsx`
- Modify: `src/components/admin/PostForm.tsx`
- Create: `public/uploads/.gitkeep`

- [ ] **Step 1: Implement protected upload action**

Create `uploadImageAction(formData)` that:

- calls `requireAdmin()`
- reads a `File` from `image`
- accepts `image/jpeg`, `image/png`, `image/webp`, and `image/gif`
- rejects empty files and files larger than 5 MB
- writes to `public/uploads/YYYY/MM/<safe-random-name>.<ext>`
- returns or redirects with the public path

- [ ] **Step 2: Add upload fields to forms**

Add file input controls to product and blog forms. Keep existing path text inputs so users can still paste a URL/path manually.

- [ ] **Step 3: Run verification**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/admin/actions/uploads.ts src/components/admin/ProductForm.tsx src/components/admin/PostForm.tsx public/uploads/.gitkeep
git commit -m "feat: add admin image uploads"
```

---

### Task 16: Update Sitemap And Metadata

**Files:**
- Modify: `src/app/sitemap.ts`
- Modify: `src/app/products/[slug]/page.tsx`
- Modify: `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Update sitemap**

Include static routes plus published product and blog detail routes from SQLite. Use `NEXT_PUBLIC_SITE_URL` fallback already present in the project.

- [ ] **Step 2: Verify detail metadata**

Ensure product and blog detail pages export `generateMetadata` using SEO fields with title/description fallbacks.

- [ ] **Step 3: Run build**

Run:

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/sitemap.ts src/app/products/[slug]/page.tsx src/app/blog/[slug]/page.tsx
git commit -m "feat: include dynamic content in sitemap"
```

---

### Task 17: Final Verification And LAN Smoke Test

**Files:**
- Modify: files touched by preceding tasks only when a verification step identifies a concrete failure

- [ ] **Step 1: Run full automated checks**

Run:

```bash
npm run test:run
npm run lint
npm run build
```

Expected: all pass.

- [ ] **Step 2: Start dev server on LAN**

Run:

```bash
npm run dev -- --hostname 0.0.0.0 --port 3002
```

If `3002` is busy, use the next free port and record the actual URL.

- [ ] **Step 3: Manual public smoke test**

Open:

- `/`
- `/products`
- one `/products/[slug]`
- `/blog`
- one `/blog/[slug]`
- `/contact`

Expected: pages render without server errors, product/blog content comes from seeded SQLite data, and detail routes work.

- [ ] **Step 4: Manual inquiry smoke test**

Submit an inquiry on product detail with:

- name: `Test Buyer`
- email: `buyer@example.com`
- quantity: `1000 pcs`
- message: `Please quote this cap.`

Expected: inline success message appears.

- [ ] **Step 5: Manual admin smoke test**

Set local environment:

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-me
AUTH_SECRET=local-development-secret
```

Open `/admin/login`, log in, and confirm:

- dashboard loads
- submitted inquiry appears in `/admin/inquiries`
- inquiry can be marked handled
- product can be edited and visible on the public product detail page
- blog post can be edited and visible on the public blog detail page

- [ ] **Step 6: Commit final fixes**

If smoke testing required small fixes:

```bash
git status --short
git add path/to/fixed-file
git commit -m "fix: complete trade site smoke test"
```

If no fixes were needed, do not create an empty commit.

---

## Self-Review Checklist

- Spec coverage: product maintenance, blog maintenance, product detail pages, inquiry submission, and backend inquiry review are covered.
- TDD coverage: repositories, validation, auth, and dashboard aggregates have failing-test-first tasks.
- Runtime verification: lint, build, and manual smoke tests are included.
- Data migration: current hard-coded product and blog content is required as seed data.
- Security: protected pages and Server Actions must call auth helpers.
- Scope control: multi-user auth, external DB, rich text editor, email notifications, ecommerce, and CDN storage remain out of scope.
