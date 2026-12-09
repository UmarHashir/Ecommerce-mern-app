# Cartify — MERN E-commerce Store

A full-stack e-commerce application built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring product browsing, cart and checkout with Stripe payments, order management, product reviews, and an admin dashboard.

**Live demo:** https://ecommerce-mern-app-liard.vercel.app/

## Demo accounts

Seeded by `npm run seed` (sample data only — do not reuse these passwords anywhere real):

| Role     | Email                  | Password       |
| -------- | ---------------------- | -------------- |
| Admin    | admin@cartify.demo     | `Admin@123`    |
| Customer | customer@cartify.demo  | `Customer@123` |

Use the admin account to open the admin dashboard (products, categories, coupons, orders, users) for screenshots. Use the customer account to try checkout, orders, wishlist, and reviews. Stripe test card: `4242 4242 4242 4242`, any future date and CVC.

## Features

- Product catalog with search, category/brand filters, price range, and sorting
- Product details with image gallery, stock status, and customer reviews
- Reviews: logged-in users can post, edit, and delete their own reviews; star ratings are computed from real reviews (products without reviews show "No reviews yet")
- Cart, wishlist, and coupons
- Checkout flow: shipping info → order review → Stripe payment → order confirmation
- Server-side order pricing: totals are recalculated from database prices and the Stripe payment is verified before stock is decremented
- Order history, order details, and PDF invoices
- Admin dashboard: revenue/order charts, product/category/coupon/user management, order status updates
- Authentication with JWT and role-based access (customer/admin)
- Image uploads via Cloudinary, order emails via Nodemailer
- Honest storefront stats: the hero product count is read live from the catalog API

## Tech stack

- **Frontend:** React 19, Vite, React Router, Tailwind CSS, Framer Motion, React Hook Form, Recharts, Stripe Elements
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), JWT, Stripe, Cloudinary, Nodemailer, PDFKit
- **Deployment:** Vercel (frontend, SPA rewrites in `client/vercel.json`), any Node host for the API

## Project structure

```
client/   React + Vite frontend
server/   Express API (routes, controllers, models, middleware)
  scripts/seed.js   Database seed: categories, cleaned catalog, demo users
```

## Local setup

Prerequisites: Node.js 18+ and a MongoDB database (local or Atlas).

### 1. Backend

```bash
cd server
npm install
cp .env.example .env   # then fill in the values below
npm run seed -- --prune --order   # seed catalog + demo users + sample order
npm run dev
```

Environment variables (`server/.env`, names only):

```
PORT
NODE_ENV
MONGO_URI
JWT_SECRET
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
STRIPE_SECRET_KEY
EMAIL_HOST
EMAIL_PORT
EMAIL_USER
EMAIL_PASS
EMAIL_FROM
```

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Environment variables (`client/.env`, names only):

```
VITE_API_URL
VITE_STRIPE_PUBLISHABLE_KEY
```

## Seed data

```bash
cd server
npm run seed                 # upsert categories, demo users, cleaned catalog
npm run seed -- --prune      # also delete legacy products outside the catalog
npm run seed -- --order      # also create a sample delivered order
```

The seed catalog contains 12 products with realistic USD prices and matching brands/categories. Ratings start at 0 and are computed only from real customer reviews. **After deploying code changes, re-run the seed against the production database (`--prune` recommended once) so the live catalog matches the cleaned data.**

## Screenshots

<!-- Add screenshots here: home/hero, shop grid, product details with reviews, checkout, admin dashboard -->
<!-- ![Home](docs/screenshots/home.png) -->
<!-- ![Shop](docs/screenshots/shop.png) -->
<!-- ![Admin dashboard](docs/screenshots/admin.png) -->

_Screenshots coming soon — the shop page and admin dashboard make the best portfolio shots._

## Author

**Umar Hashir** — Full Stack Developer
GitHub: https://github.com/UmarHashir
Portfolio: https://mern-portfolio-brown-omega.vercel.app
