# Trade Independent Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the current static perfume cap marketing site into a database-backed foreign trade independent site with admin-managed products, admin-managed blog posts, product/blog detail pages, public inquiry submission, and admin inquiry review.

**Architecture:** Keep the existing Next.js App Router application. Add a server-only repository layer with two providers: MySQL for production and SQLite for local development/testing. Runtime database choice comes from environment variables. Public pages, Server Actions, and admin pages call provider-neutral repository functions only.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, MySQL through `mysql2`, SQLite through `better-sqlite3` for local development, Zod validation, Vitest for unit tests, Node `crypto` for cookie signing.

---

## Database Configuration

Environment variables:

- `DATABASE_PROVIDER`: `mysql` or `sqlite`; default `sqlite`.
- `MYSQL_HOST`: required when `DATABASE_PROVIDER=mysql`.
- `MYSQL_PORT`: optional, default `3306`.
- `MYSQL_DATABASE`: required when `DATABASE_PROVIDER=mysql`.
- `MYSQL_USER`: required when `DATABASE_PROVIDER=mysql`.
- `MYSQL_PASSWORD`: required when `DATABASE_PROVIDER=mysql`.
- `MYSQL_SSL`: optional `true` or `false`.
- `SQLITE_DATABASE_PATH`: optional local file path, default `data/site.sqlite`.
- `ADMIN_USERNAME`: required for admin login.
- `ADMIN_PASSWORD`: required for admin login.
- `AUTH_SECRET`: required for signed admin session cookies.
- `NEXT_PUBLIC_SITE_URL`: optional public site URL for metadata/sitemap.

## File Structure

- Modify `package.json`: add `mysql2`, `better-sqlite3`, `zod`, `vitest`, and test scripts.
- Create `vitest.config.ts`: Node test environment for server modules.
- Create `src/lib/db/types.ts`: shared product, post, inquiry, dashboard, and input types.
- Create `src/lib/db/config.ts`: reads and validates database environment configuration.
- Create `src/lib/db/schema.ts`: provider-specific migration SQL strings for MySQL and SQLite.
- Create `src/lib/db/adapter.ts`: common database adapter contract used by repositories.
- Create `src/lib/db/sqlite.ts`: SQLite adapter and local schema initialization.
- Create `src/lib/db/mysql.ts`: MySQL pool adapter and schema initialization.
- Create `src/lib/db/index.ts`: provider selection, cached adapter, and seed coordination.
- Create `src/lib/db/seed.ts`: initial products and posts migrated from current hard-coded content.
- Create `src/lib/db/products.ts`: product repository helpers using the adapter contract.
- Create `src/lib/db/posts.ts`: blog repository helpers using the adapter contract.
- Create `src/lib/db/inquiries.ts`: inquiry repository helpers using the adapter contract.
- Create `src/lib/db/dashboard.ts`: admin dashboard aggregate helpers using the adapter contract.
- Create `src/lib/validation/product.ts`: Zod schemas and normalization for product forms.
- Create `src/lib/validation/post.ts`: Zod schemas and normalization for blog forms.
- Create `src/lib/validation/inquiry.ts`: Zod schemas and normalization for inquiry forms.
- Create `src/lib/auth/session.ts`: admin credential verification, cookie signing, and session helpers.
- Create `src/app/actions/inquiries.ts`: public inquiry Server Action.
- Create `src/app/admin/actions/auth.ts`: login/logout Server Actions.
- Create `src/app/admin/actions/products.ts`: protected product Server Actions.
- Create `src/app/admin/actions/posts.ts`: protected blog Server Actions.
- Create `src/app/admin/actions/inquiries.ts`: protected inquiry status Server Action.
- Create `src/app/admin/actions/uploads.ts`: protected local image upload action.
- Create `src/components/InquiryForm.tsx`: reusable public inquiry form.
- Create `src/components/admin/AdminShell.tsx`: admin navigation shell.
- Create `src/components/admin/ProductForm.tsx`: admin product create/edit form.
- Create `src/components/admin/PostForm.tsx`: admin blog create/edit form.
- Create `src/app/admin/login/page.tsx`: admin login page.
- Create `src/app/admin/(protected)/layout.tsx`: protected admin layout.
- Create `src/app/admin/(protected)/page.tsx`: dashboard.
- Create `src/app/admin/(protected)/products/page.tsx`: product list.
- Create `src/app/admin/(protected)/products/new/page.tsx`: new product page.
- Create `src/app/admin/(protected)/products/[id]/edit/page.tsx`: edit product page.
- Create `src/app/admin/(protected)/blog/page.tsx`: blog list.
- Create `src/app/admin/(protected)/blog/new/page.tsx`: new blog page.
- Create `src/app/admin/(protected)/blog/[id]/edit/page.tsx`: edit blog page.
- Create `src/app/admin/(protected)/inquiries/page.tsx`: inquiry list.
- Create `src/app/admin/(protected)/inquiries/[id]/page.tsx`: inquiry detail.
- Modify `src/app/page.tsx`: read featured products through repository helpers.
- Modify `src/app/products/page.tsx`: read published products through repository helpers.
- Create `src/app/products/[slug]/page.tsx`: public product detail page.
- Modify `src/app/blog/page.tsx`: read published posts through repository helpers.
- Create `src/app/blog/[slug]/page.tsx`: public blog detail page.
- Modify `src/app/contact/page.tsx`: use persistent inquiry form.
- Modify `src/components/ContactForm.tsx`: render `InquiryForm` instead of alert-only behavior.
- Modify `src/app/sitemap.ts`: include published products and posts.
- Create `public/uploads/.gitkeep`: preserve upload directory.

## Guardrails

- Production uses MySQL. SQLite exists for local debugging and automated tests.
- Do not import provider-specific clients into React components or Server Actions. Use repository helpers.
- Keep all database access in server-only modules.
- Every repository and validation behavior starts with a failing Vitest test.
- Admin write actions must call `requireAdmin()` internally.
- Public pages must only show published records.
- Seed data must preserve the current visible products and blog posts.
- Do not commit real database credentials or admin credentials.

---

### Task 1: Add Database And Test Dependencies

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`

- [ ] **Step 1: Install dependencies**

```bash
npm install mysql2 better-sqlite3 zod
npm install -D vitest @types/better-sqlite3
```

Expected: dependencies are added to `package.json` and `package-lock.json`.

- [ ] **Step 2: Add test scripts**

Add:

```json
{
  "test": "vitest",
  "test:run": "vitest run"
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

- [ ] **Step 4: Verify**

```bash
npm run test:run
```

Expected: Vitest starts successfully and reports no tests or all existing tests passing.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "test: add database test tooling"
```

---

### Task 2: Add Database Config, Types, Schema, And Adapters

**Files:**
- Create: `src/lib/db/config.ts`
- Create: `src/lib/db/types.ts`
- Create: `src/lib/db/schema.ts`
- Create: `src/lib/db/adapter.ts`
- Create: `src/lib/db/sqlite.ts`
- Create: `src/lib/db/mysql.ts`
- Create: `src/lib/db/index.ts`
- Test: `src/lib/db/config.test.ts`
- Test: `src/lib/db/schema.test.ts`
- Test: `src/lib/db/sqlite.test.ts`

- [ ] **Step 1: Write failing config tests**

Create tests proving:

- missing `DATABASE_PROVIDER` resolves to SQLite.
- `DATABASE_PROVIDER=sqlite` uses `SQLITE_DATABASE_PATH` or `data/site.sqlite`.
- `DATABASE_PROVIDER=mysql` requires host, database, user, and password.
- `MYSQL_PORT` defaults to `3306`.
- `MYSQL_SSL=true` becomes boolean `true`.

Run:

```bash
npm run test:run -- src/lib/db/config.test.ts
```

Expected: FAIL because config module does not exist.

- [ ] **Step 2: Implement config and shared types**

Create `src/lib/db/config.ts` with `getDatabaseConfig(env = process.env)` returning a discriminated union:

```ts
type DatabaseConfig =
  | { provider: "sqlite"; path: string }
  | { provider: "mysql"; host: string; port: number; database: string; user: string; password: string; ssl: boolean };
```

Create `src/lib/db/types.ts` for `Product`, `Post`, `Inquiry`, `InquiryStatus`, `ProductInput`, `PostInput`, `InquiryInput`, and `DashboardStats`.

- [ ] **Step 3: Write failing schema tests**

Create tests proving:

- `sqliteSchemaSql` contains `create table if not exists products`, `posts`, and `inquiries`.
- `mysqlSchemaSql` contains `create table if not exists products`, `posts`, and `inquiries`.
- MySQL schema uses `json` columns for `gallery_images` and `specifications`.
- SQLite schema uses `text` columns for JSON payloads.

Run:

```bash
npm run test:run -- src/lib/db/schema.test.ts
```

Expected: FAIL because schema module does not exist.

- [ ] **Step 4: Implement schema SQL**

Create `src/lib/db/schema.ts` exporting:

```ts
export const sqliteSchemaSql: string[];
export const mysqlSchemaSql: string[];
```

Both schemas create `products`, `posts`, and `inquiries` with equivalent columns. MySQL uses `int auto_increment primary key`, `varchar`, `text`, `json`, `tinyint(1)`, and indexes. SQLite uses `integer primary key autoincrement`, `text`, and `integer` booleans.

- [ ] **Step 5: Write failing SQLite adapter test**

Create a test that opens a temporary SQLite database through `createSqliteAdapter`, runs migrations, inserts a row through adapter methods, and reads it back.

Run:

```bash
npm run test:run -- src/lib/db/sqlite.test.ts
```

Expected: FAIL because adapter modules do not exist.

- [ ] **Step 6: Implement adapter contract and providers**

Create `src/lib/db/adapter.ts`:

```ts
export type DbAdapter = {
  provider: "mysql" | "sqlite";
  migrate(): Promise<void>;
  query<T = unknown>(sql: string, params?: unknown[]): Promise<T[]>;
  execute(sql: string, params?: unknown[]): Promise<{ insertId?: number; changes?: number }>;
  close(): Promise<void>;
};
```

Create `src/lib/db/sqlite.ts` using `better-sqlite3`.

Create `src/lib/db/mysql.ts` using `mysql2/promise`.

Create `src/lib/db/index.ts` with `getDb()` that selects provider from `getDatabaseConfig()`, caches the adapter, calls `migrate()`, and seeds initial content once.

- [ ] **Step 7: Run tests**

```bash
npm run test:run -- src/lib/db/config.test.ts src/lib/db/schema.test.ts src/lib/db/sqlite.test.ts
```

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add src/lib/db vitest.config.ts package.json package-lock.json
git commit -m "feat: add database provider adapters"
```

---

### Task 3: Add Product Repository And Seed Data

**Files:**
- Create: `src/lib/db/products.ts`
- Create: `src/lib/db/seed.ts`
- Test: `src/lib/db/products.test.ts`

- [ ] **Step 1: Write failing product repository tests**

Use the SQLite adapter from Task 2. Tests must prove:

- drafts are hidden from public listing.
- published products sort by `sort_order asc, id asc`.
- slug lookup returns only published products.
- create/update/delete work through repository helpers.
- `seedInitialContent(adapter)` inserts the existing public product records once.

Run:

```bash
npm run test:run -- src/lib/db/products.test.ts
```

Expected: FAIL because product repository and seed module do not exist.

- [ ] **Step 2: Implement product repository**

Create provider-neutral functions:

```ts
export async function createProduct(db: DbAdapter, input: ProductInput): Promise<Product>;
export async function updateProduct(db: DbAdapter, id: number, input: ProductInput): Promise<Product>;
export async function deleteProduct(db: DbAdapter, id: number): Promise<void>;
export async function listProducts(db: DbAdapter, filters?: { query?: string; status?: "published" | "draft" }): Promise<Product[]>;
export async function listPublishedProducts(db: DbAdapter, limit?: number): Promise<Product[]>;
export async function getProductById(db: DbAdapter, id: number): Promise<Product | null>;
export async function getPublishedProductBySlug(db: DbAdapter, slug: string): Promise<Product | null>;
```

Use adapter placeholders generated by a helper so MySQL uses `?` and SQLite also uses `?`. Store JSON fields as JSON strings when SQLite is active and JSON values when MySQL is active.

- [ ] **Step 3: Implement product seed data**

Seed the six current product categories with title, slug, category, summary, description, image, specifications, SEO fields, publish state, and sort order.

- [ ] **Step 4: Run tests**

```bash
npm run test:run -- src/lib/db/products.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/db/products.ts src/lib/db/seed.ts src/lib/db/products.test.ts
git commit -m "feat: add product repository"
```

---

### Task 4: Add Blog Repository And Seed Data

**Files:**
- Create: `src/lib/db/posts.ts`
- Modify: `src/lib/db/seed.ts`
- Test: `src/lib/db/posts.test.ts`

- [ ] **Step 1: Write failing blog repository tests**

Use the SQLite adapter. Tests must prove:

- drafts are hidden from public listing.
- published posts sort by `published_at desc, id desc`.
- slug lookup returns only published posts.
- create/update/delete work.
- seed data inserts the six current blog posts once.

- [ ] **Step 2: Implement blog repository**

Create provider-neutral functions:

```ts
export async function createPost(db: DbAdapter, input: PostInput): Promise<Post>;
export async function updatePost(db: DbAdapter, id: number, input: PostInput): Promise<Post>;
export async function deletePost(db: DbAdapter, id: number): Promise<void>;
export async function listPosts(db: DbAdapter, filters?: { query?: string; status?: "published" | "draft" }): Promise<Post[]>;
export async function listPublishedPosts(db: DbAdapter, limit?: number): Promise<Post[]>;
export async function getPostById(db: DbAdapter, id: number): Promise<Post | null>;
export async function getPublishedPostBySlug(db: DbAdapter, slug: string): Promise<Post | null>;
```

- [ ] **Step 3: Extend seed data**

Seed the six current blog posts using their existing slugs, categories, authors, dates, excerpts, cover images, and full content.

- [ ] **Step 4: Run tests and commit**

```bash
npm run test:run -- src/lib/db/posts.test.ts src/lib/db/products.test.ts
git add src/lib/db/posts.ts src/lib/db/seed.ts src/lib/db/posts.test.ts
git commit -m "feat: add blog repository"
```

---

### Task 5: Add Inquiry Validation And Repository

**Files:**
- Create: `src/lib/validation/inquiry.ts`
- Create: `src/lib/db/inquiries.ts`
- Test: `src/lib/db/inquiries.test.ts`

- [ ] **Step 1: Write failing tests**

Tests must prove:

- missing name, invalid email, and missing message return validation errors.
- a valid inquiry is created with status `new`.
- list order is newest first.
- status can change between `new` and `handled`.

- [ ] **Step 2: Implement validation**

Create `parseInquiryInput(input)` using Zod. Required fields: name, email, message. Enforce maximum lengths and email format.

- [ ] **Step 3: Implement repository**

Create:

```ts
export async function createInquiry(db: DbAdapter, input: InquiryInput): Promise<Inquiry>;
export async function listInquiries(db: DbAdapter, status?: InquiryStatus): Promise<Inquiry[]>;
export async function getInquiryById(db: DbAdapter, id: number): Promise<Inquiry | null>;
export async function updateInquiryStatus(db: DbAdapter, id: number, status: InquiryStatus): Promise<Inquiry>;
```

- [ ] **Step 4: Verify and commit**

```bash
npm run test:run -- src/lib/db/inquiries.test.ts
git add src/lib/validation/inquiry.ts src/lib/db/inquiries.ts src/lib/db/inquiries.test.ts
git commit -m "feat: add inquiry repository"
```

---

### Task 6: Add Product And Blog Form Validation

**Files:**
- Create: `src/lib/validation/product.ts`
- Create: `src/lib/validation/post.ts`
- Test: `src/lib/validation/product.test.ts`
- Test: `src/lib/validation/post.test.ts`

- [ ] **Step 1: Write failing tests**

Tests must prove required titles/slugs, slug format, checkbox normalization, date normalization, and product specification parsing from `Label: Value` lines.

- [ ] **Step 2: Implement validation modules**

Create `parseProductForm(input)` returning `ProductInput` and `parsePostForm(input)` returning `PostInput`.

- [ ] **Step 3: Verify and commit**

```bash
npm run test:run -- src/lib/validation/product.test.ts src/lib/validation/post.test.ts
git add src/lib/validation/product.ts src/lib/validation/post.ts src/lib/validation/product.test.ts src/lib/validation/post.test.ts
git commit -m "feat: add admin form validation"
```

---

### Task 7: Add Admin Session Authentication

**Files:**
- Create: `src/lib/auth/session.ts`
- Test: `src/lib/auth/session.test.ts`
- Create: `src/app/admin/actions/auth.ts`
- Create: `src/app/admin/login/page.tsx`

- [ ] **Step 1: Write failing auth tests**

Tests must prove configured credentials validate, wrong credentials fail, signed session values verify, and tampered session values fail.

- [ ] **Step 2: Implement session helpers**

Use `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `AUTH_SECRET`. Store signed HTTP-only cookie named `perfumecaps_admin`.

- [ ] **Step 3: Add login/logout actions and login page**

Login sets cookie and redirects to `/admin`. Logout clears cookie and redirects to `/admin/login`.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:run -- src/lib/auth/session.test.ts
npm run lint
git add src/lib/auth/session.ts src/lib/auth/session.test.ts src/app/admin/actions/auth.ts src/app/admin/login/page.tsx
git commit -m "feat: add admin authentication"
```

---

### Task 8: Add Public Inquiry Action And Form

**Files:**
- Create: `src/app/actions/inquiries.ts`
- Test: `src/app/actions/inquiries.test.ts`
- Create: `src/components/InquiryForm.tsx`
- Modify: `src/components/ContactForm.tsx`
- Modify: `src/app/contact/page.tsx`

- [ ] **Step 1: Write failing mapping test**

Test a pure helper `formDataToInquiryInput(formData)` copies form fields into an object accepted by `parseInquiryInput`.

- [ ] **Step 2: Implement Server Action**

`submitInquiryAction` calls `getDb()`, validates form input, writes through `createInquiry`, revalidates admin inquiry paths, and returns inline form state.

- [ ] **Step 3: Implement form UI**

Use `useActionState`. Render field errors and success message. Include hidden source/product fields.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:run -- src/app/actions/inquiries.test.ts
npm run lint
git add src/app/actions/inquiries.ts src/app/actions/inquiries.test.ts src/components/InquiryForm.tsx src/components/ContactForm.tsx src/app/contact/page.tsx
git commit -m "feat: persist public inquiries"
```

---

### Task 9: Convert Public Product Pages To Database

**Files:**
- Modify: `src/app/products/page.tsx`
- Create: `src/app/products/[slug]/page.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Update listing and home**

Use `await getDb()` and product repository helpers. Keep existing visual layout. Link cards to `/products/[slug]`.

- [ ] **Step 2: Add product detail page**

Render gallery, summary, description, specifications, JSON-LD, and product-tied `InquiryForm`. Missing/unpublished products call `notFound()`.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
git add src/app/products/page.tsx src/app/products/[slug]/page.tsx src/app/page.tsx
git commit -m "feat: add database-backed product pages"
```

---

### Task 10: Convert Public Blog Pages To Database

**Files:**
- Modify: `src/app/blog/page.tsx`
- Create: `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Update blog listing**

Use `await getDb()` and blog repository helpers. Keep existing hero, filters, card grid, cover image, category pill, date, author, excerpt, and read-more structure.

- [ ] **Step 2: Add blog detail page**

Render cover, metadata, content, recent posts, metadata, and BlogPosting JSON-LD. Missing/unpublished posts call `notFound()`.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
git add src/app/blog/page.tsx src/app/blog/[slug]/page.tsx
git commit -m "feat: add database-backed blog pages"
```

---

### Task 11: Add Protected Admin Dashboard

**Files:**
- Create: `src/components/admin/AdminShell.tsx`
- Create: `src/lib/db/dashboard.ts`
- Test: `src/lib/db/dashboard.test.ts`
- Create: `src/app/admin/(protected)/layout.tsx`
- Create: `src/app/admin/(protected)/page.tsx`

- [ ] **Step 1: Write failing dashboard test**

Test counts for products, posts, new inquiries, and recent inquiries through the local test adapter.

- [ ] **Step 2: Implement dashboard repository**

Create `getDashboardStats(db)`.

- [ ] **Step 3: Implement protected admin shell**

Protected layout calls `requireAdmin()`. Login remains outside `(protected)` route group.

- [ ] **Step 4: Verify and commit**

```bash
npm run test:run -- src/lib/db/dashboard.test.ts
npm run build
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

- [ ] **Step 1: Implement protected actions**

Actions: create, update, delete, publish/unpublish. Each calls `requireAdmin()`, validates input, mutates through repositories, and revalidates public/admin paths.

- [ ] **Step 2: Implement product admin UI**

List supports search and status filters. Form supports title, slug, category, summary, description, image paths, gallery paths, specs, SEO fields, publish checkbox, and sort order.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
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

- [ ] **Step 1: Implement protected actions**

Actions: create, update, delete, publish/unpublish. Each calls `requireAdmin()`, validates input, mutates through repositories, and revalidates public/admin paths.

- [ ] **Step 2: Implement blog admin UI**

List supports search and status filters. Form supports title, slug, category, excerpt, content, cover image path, author, SEO fields, publish checkbox, and published date.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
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

`updateInquiryStatusAction` calls `requireAdmin()`, validates id/status, updates through repository, and revalidates `/admin` plus `/admin/inquiries`.

- [ ] **Step 2: Implement inquiry pages**

List supports status filter and newest-first ordering. Detail shows full customer info, message, source path, product snapshot, and status toggle.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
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

Accept JPEG, PNG, WebP, and GIF up to 5 MB. Write to `public/uploads/YYYY/MM/<random-name>.<ext>`. Return a public path. Reject invalid files with an admin-readable error.

- [ ] **Step 2: Add upload controls**

Product and blog forms keep manual path fields and add file upload controls.

- [ ] **Step 3: Verify and commit**

```bash
npm run lint
npm run build
git add src/app/admin/actions/uploads.ts src/components/admin/ProductForm.tsx src/components/admin/PostForm.tsx public/uploads/.gitkeep
git commit -m "feat: add admin image uploads"
```

---

### Task 16: Update Sitemap, Env Docs, And Deployment Notes

**Files:**
- Modify: `src/app/sitemap.ts`
- Create: `.env.example`
- Create or modify: `README.md`

- [ ] **Step 1: Update sitemap**

Include static public routes plus published product and blog detail routes through repository helpers.

- [ ] **Step 2: Add environment template**

`.env.example` must include MySQL production variables, SQLite local fallback variables, admin credentials, auth secret, and site URL placeholders without real secrets.

- [ ] **Step 3: Update README deployment section**

Document:

- local SQLite development command flow.
- MySQL production environment variables.
- `npm install`, `npm run build`, `npm run start`.
- Hostinger Node.js deployment notes.

- [ ] **Step 4: Verify and commit**

```bash
npm run build
git add src/app/sitemap.ts .env.example README.md
git commit -m "docs: add database deployment configuration"
```

---

### Task 17: Final Verification And LAN Smoke Test

**Files:**
- Modify only files that fail verification.

- [ ] **Step 1: Run full checks**

```bash
npm run test:run
npm run lint
npm run build
```

Expected: all pass.

- [ ] **Step 2: Run local SQLite smoke test**

Start:

```bash
DATABASE_PROVIDER=sqlite SQLITE_DATABASE_PATH=data/site.sqlite npm run dev -- --hostname 0.0.0.0 --port 3002
```

Verify public pages, product detail, blog detail, inquiry submission, admin login, inquiry review, product edit, and blog edit.

- [ ] **Step 3: Run MySQL connection smoke test**

With a real MySQL database available, set:

```bash
DATABASE_PROVIDER=mysql
MYSQL_HOST=<host>
MYSQL_PORT=3306
MYSQL_DATABASE=<database>
MYSQL_USER=<user>
MYSQL_PASSWORD=<password>
MYSQL_SSL=false
```

Run:

```bash
npm run build
npm run start
```

Verify the app starts, migrations run, seed data appears, and inquiry submission writes to MySQL.

- [ ] **Step 4: Commit final fixes**

If fixes were required:

```bash
git status --short
git add path/to/fixed-file
git commit -m "fix: complete database deployment smoke test"
```

Do not create an empty commit.

---

## Self-Review Checklist

- Spec coverage: MySQL production, SQLite local debugging, environment-driven configuration, product maintenance, blog maintenance, product details, inquiries, and admin review are covered.
- Provider isolation: UI and Server Actions depend on repository helpers, not provider clients.
- TDD coverage: config, schema, adapters, repositories, validation, auth, and dashboard have failing-test-first tasks.
- Deployment coverage: `.env.example`, README, Hostinger notes, MySQL smoke test, and local SQLite smoke test are included.
- Security: no credentials are committed; admin writes re-check auth.
