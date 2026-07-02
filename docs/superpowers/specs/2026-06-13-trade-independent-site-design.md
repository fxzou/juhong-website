# Trade Independent Site Design

## Goal

Refactor the current perfume cap marketing site into a maintainable foreign trade independent site. The finished system must let an administrator maintain products and blog posts, publish product detail pages and blog detail pages, collect customer inquiries from the public site, and review inquiries in the admin backend.

## Confirmed Decisions

- Data storage: production uses MySQL configured by environment variables; local development may use SQLite for lightweight debugging.
- Admin model: one administrator account configured through environment variables.
- Media storage: uploaded images saved under `public/uploads`; database rows store public image paths.
- Editing model: plain form fields and textarea content first. Rich text editing is out of scope for this implementation.
- Existing public visual style and page structure should be preserved where possible, but product and blog content must become database-driven.

## Current State

The project is a Next.js App Router site. Public pages currently hard-code product and blog arrays in page files. The contact form is a client-only form that shows an alert and does not persist inquiries. There are no product detail pages, blog detail pages, admin pages, database layer, authentication, or persistent inquiry records.

The implementation should work with the current dirty worktree and preserve existing site content by migrating it into seed data rather than deleting it.

## Architecture

The system stays inside the existing Next.js application.

- `src/lib/db` owns database adapter selection, MySQL and SQLite connection setup, schema initialization, seed data, and repository-style query helpers.
- Public pages read only published records through the database repository layer.
- Admin pages read all records and mutate data through Server Actions.
- Public inquiry forms submit through Server Actions and write through the configured database adapter.
- Admin authentication uses signed or encrypted cookies and environment credentials.
- Image uploads write files to `public/uploads` and return a public path such as `/uploads/products/example.webp`.

Server Actions and admin pages must check authentication before every protected read or write. Public mutation actions must validate form input on the server before writing to the database.

## Database Configuration

Production uses MySQL. Local development can use SQLite when a MySQL server is not available.

Environment variables:

- `DATABASE_PROVIDER`: `mysql` or `sqlite`; defaults to `sqlite` for local development.
- `MYSQL_HOST`: MySQL host for production.
- `MYSQL_PORT`: MySQL port; defaults to `3306`.
- `MYSQL_DATABASE`: MySQL database name.
- `MYSQL_USER`: MySQL username.
- `MYSQL_PASSWORD`: MySQL password.
- `MYSQL_SSL`: optional `true` or `false`, used when the hosting provider requires TLS.
- `SQLITE_DATABASE_PATH`: local SQLite file path; defaults to `data/site.sqlite`.

The repository layer must expose the same product, post, inquiry, and dashboard operations regardless of provider. Public pages, Server Actions, and admin pages must depend on the repository interfaces rather than provider-specific SQL clients. MySQL is the deployment target; SQLite is only a local debugging and test convenience.

## Data Model

### Products

Fields:

- `id`: integer primary key
- `title`: required display title
- `slug`: required unique URL slug
- `category`: product category
- `summary`: short listing text
- `description`: long product detail text
- `main_image`: public path for the main image
- `gallery_images`: JSON array of public image paths
- `specifications`: JSON object or array for label/value specs
- `seo_title`: optional SEO title
- `seo_description`: optional SEO description
- `is_published`: boolean
- `sort_order`: integer
- `created_at`: ISO timestamp
- `updated_at`: ISO timestamp

### Blog Posts

Fields:

- `id`: integer primary key
- `title`: required display title
- `slug`: required unique URL slug
- `category`: blog category
- `excerpt`: short listing text
- `content`: full article text
- `cover_image`: public path for the cover image
- `author`: display author
- `seo_title`: optional SEO title
- `seo_description`: optional SEO description
- `is_published`: boolean
- `published_at`: ISO timestamp
- `created_at`: ISO timestamp
- `updated_at`: ISO timestamp

### Inquiries

Fields:

- `id`: integer primary key
- `name`: required customer name
- `email`: required valid email
- `company`: optional company
- `phone`: optional phone
- `product_interest`: optional free text/category
- `quantity`: optional expected quantity
- `message`: required customer message
- `source_path`: page where the inquiry was submitted
- `product_id`: optional related product ID
- `product_title`: optional product title snapshot
- `status`: `new` or `handled`
- `created_at`: ISO timestamp
- `updated_at`: ISO timestamp

## Admin Authentication

Environment variables:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `AUTH_SECRET`

Routes:

- `/admin/login`: login form
- `/admin/logout`: clears session cookie
- `/admin`: dashboard
- `/admin/*`: protected backend pages

Login verifies the submitted username and password against environment variables. On success, the app writes a signed or encrypted HTTP-only cookie. Protected pages redirect unauthenticated users to `/admin/login`.

Every admin Server Action must re-check authentication internally. Rendering an admin page is not enough authorization because Server Actions are reachable through direct POST requests.

## Admin Pages

### Dashboard

Route: `/admin`

Shows:

- total products
- total blog posts
- new inquiry count
- recent inquiry list
- quick links to product, blog, and inquiry management

### Products

Routes:

- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]/edit`

Capabilities:

- list all products
- search by title/category
- filter by published status
- create product
- edit product
- delete product
- publish/unpublish product
- upload main image and gallery images
- edit slug, SEO fields, sort order, summary, description, and specifications

### Blog

Routes:

- `/admin/blog`
- `/admin/blog/new`
- `/admin/blog/[id]/edit`

Capabilities:

- list all posts
- search by title/category
- filter by published status
- create post
- edit post
- delete post
- publish/unpublish post
- upload cover image
- edit slug, SEO fields, excerpt, content, author, and publish date

### Inquiries

Routes:

- `/admin/inquiries`
- `/admin/inquiries/[id]`

Capabilities:

- list inquiries with newest first and new inquiries prioritized
- filter by `new` or `handled`
- view customer contact details and message
- view source page and related product snapshot
- mark inquiry as handled or new

## Public Pages

### Product Listing

Route: `/products`

Reads published products through the database repository layer. Displays category, summary, main image, and a link to each detail page.

### Product Detail

Route: `/products/[slug]`

Displays:

- product title
- main image and gallery
- summary and full description
- specifications
- practical foreign trade details such as MOQ, sampling, lead time, and customization guidance
- product JSON-LD where applicable
- inquiry form tied to the product

Missing or unpublished products return a not-found response.

### Blog Listing

Route: `/blog`

Reads published posts through the database repository layer. Displays cover image, category, publish date, author, excerpt, and link to each detail page.

### Blog Detail

Route: `/blog/[slug]`

Displays:

- post title
- cover image
- category
- author
- publish date
- full content
- recommended recent posts

Missing or unpublished posts return a not-found response.

### Home Page

The featured products section reads published products through the repository layer using `sort_order`. If fewer products are available, it shows the available records without failing.

### Sitemap

The sitemap includes:

- static public pages
- published product detail URLs
- published blog detail URLs

## Inquiry Flow

Inquiry forms exist on:

- `/contact`
- `/products/[slug]`

Fields:

- name
- email
- company
- phone
- product interest
- expected quantity
- message

Server validation:

- name is required
- email is required and must be valid
- message is required
- long text fields are rejected or normalized before insert
- product relation is accepted only if the product exists

On success, the user sees an inline success message. The action writes a `new` inquiry row with source page and product snapshot data. The admin inquiry list must show the submitted inquiry without manual file edits or server restart.

## Error Handling

- Public forms return user-readable validation messages.
- Admin forms return field-level or page-level errors and do not silently discard failed writes.
- Duplicate slugs are rejected with a clear admin-facing message.
- Upload handling accepts common web image formats and rejects missing or non-image files.
- Missing public records render not-found pages rather than blank pages.
- Missing admin environment variables should fail clearly during admin login attempts.

## Testing And Verification

Automated tests should cover:

- Database schema initialization and repository behavior against SQLite for fast local tests.
- MySQL SQL migration/schema generation through deterministic migration strings.
- Product create/update/query behavior.
- Blog create/update/query behavior.
- Inquiry create and status update behavior.
- Public inquiry validation for required fields and email format.
- Admin auth helpers for valid and invalid sessions.

Project verification commands:

- `npm run lint`
- `npm run build`

Manual verification:

- Start the development server on a LAN-accessible host.
- Open `/products` and confirm products come from the configured database.
- Open a product detail page.
- Submit a product inquiry.
- Log into `/admin`.
- Confirm the inquiry appears in `/admin/inquiries`.
- Create or edit a product in `/admin/products`.
- Confirm the public product listing/detail reflects the change.
- Create or edit a blog post in `/admin/blog`.
- Confirm the public blog listing/detail reflects the change.

## Out Of Scope

- Multi-admin accounts and role-based permissions.
- External object storage/CDN.
- Rich text editor integration.
- Payment, cart, online ordering, or customer accounts.
- Email notification delivery. Inquiry storage and backend review are required; email can be added later.

## Implementation Notes

- The implementation should use dependencies compatible with Next.js 16 and the current Node runtime.
- Database access must stay server-only and must not be imported by Client Components.
- MySQL credentials and admin credentials must come from environment variables and must not be committed.
- Local SQLite fallback must not change the application-level behavior compared with MySQL.
- Existing hard-coded product and blog content should seed the initial database so the public site does not start empty.
- Existing uncommitted user work must not be reverted.
