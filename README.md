# RJ Store (Next.js + Prisma + NextAuth)

Production-ready full-stack ecommerce app for RJ Store.

## Features

- Customer auth (credentials) with customer/admin roles
- Product listing with active products only
- Cart + checkout flow
- Secure order creation (authenticated user only)
- Atomic stock checks and decrements during checkout
- Customer order history (`/orders`) and order details (`/orders/[id]`)
- Admin product CRUD (`/admin/products`) with search/filter and `isActive` toggle
- Cloudinary image upload endpoint for admin product forms
- WhatsApp order confirmation CTA on success page
- SEO metadata, robots, sitemap, loading skeletons, Next/Image optimization

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy env file:

```bash
cp .env.example .env
```

3. Run migration and generate Prisma client:

```bash
npx prisma migrate dev --name init
```

4. Seed database:

```bash
npm run seed
```

5. Run dev server:

```bash
npm run dev
```

## Required environment variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret"
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
WHATSAPP_NUMBER="923XXXXXXXXX"
```

## Seeded users

- Admin: `admin@rjstore.com` / `Admin@123`
- Customer: `customer@rjstore.com` / `Customer@123`

## Migration/seed commands

- Create migration: `npx prisma migrate dev --name <name>`
- Reset local DB: `npx prisma migrate reset`
- Seed data: `npm run seed`

## Deployment notes (Vercel + DB)

- Use a production database (PostgreSQL recommended) and update Prisma datasource provider + `DATABASE_URL`.
- Set all env vars in Vercel project settings.
- Run `npx prisma migrate deploy` during deployment.
- Ensure `NEXTAUTH_URL` is set to your production domain.
- Add Cloudinary credentials for image uploads in admin.
