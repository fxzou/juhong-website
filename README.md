# Juhong Website

Next.js foreign trade website for perfume cap products. The site supports public product/blog pages, persistent buyer inquiries, and a protected admin area for products, blog posts, inquiries, and image uploads.

## Local Development

Install dependencies:

```bash
npm install
```

Copy the environment template:

```bash
cp .env.example .env.local
```

For local debugging, keep SQLite enabled:

```bash
DATABASE_PROVIDER=sqlite
SQLITE_DATABASE_PATH=data/site.sqlite
```

Set admin credentials in `.env.local`:

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-local-password
AUTH_SECRET=replace-with-a-long-random-string
```

Start the development server:

```bash
npm run dev
```

For LAN testing:

```bash
npm run dev -- --hostname 0.0.0.0 --port 3002
```

## Production Database

Production should use MySQL. Configure these variables in the hosting control panel:

```bash
DATABASE_PROVIDER=mysql
MYSQL_HOST=your-mysql-host
MYSQL_PORT=3306
MYSQL_DATABASE=your-database
MYSQL_USER=your-database-user
MYSQL_PASSWORD=your-database-password
MYSQL_SSL=false
NEXT_PUBLIC_SITE_URL=https://your-domain.com
ADMIN_USERNAME=admin
ADMIN_PASSWORD=use-a-strong-password
AUTH_SECRET=use-a-long-random-secret
```

Do not commit real credentials.

## Build And Start

Run checks before deployment:

```bash
npm run test:run
npm run lint
npm run build
```

Start the production server:

```bash
npm run start
```

## Hostinger Notes

Use Hostinger's Node.js application hosting for this project. Upload or pull the repository, install dependencies with `npm install`, set the environment variables above, then run `npm run build`.

The startup command should be:

```bash
npm run start
```

Make sure the selected Node.js version supports Next.js 16 and React 19. Uploaded images are stored under `public/uploads`, so confirm the deployment target keeps that directory writable and persistent across restarts. If Hostinger redeploys wipe application files, move uploads to persistent storage before using the admin upload feature in production.
