# web-app — MERN E-Commerce (Express + EJS + React admin)

The application itself: an Express server that renders a storefront with EJS, exposes a JWT-protected REST API and
serves a React admin app. Written to be read by students, so the code is deliberately simple and heavily
organised by folder.

![Storefront home page](../docs/screenshots/01-home.png)

## Features

### Storefront (EJS, session login)
- **Home page** — hero, category tiles (built from the database, same list as the menu) and **featured products**
- **Shop** with pagination, **category pages**, product pages
- **Cookie-based cart** and **checkout** that creates an order
- Custom **flash messages** (no extra library)
- Register / login / logout with sessions

### Admin, two ways (both use the same MongoDB data)
| | Server-rendered admin | React admin |
|---|---|---|
| URL | `/admin` | `/react-admin` |
| Built with | EJS views + form posts | React, Vite, Material UI |
| Auth | Session cookie | JWT in `localStorage` |
| Data access | Mongoose inside the routes | REST calls to `/api/*` |

Both let an admin manage **products** (image upload, **Featured** flag), **categories**, **orders** and **change their
password**. Admins see links to both panels on the home page after logging in.

| EJS admin | React admin |
|---|---|
| ![EJS admin products](../docs/screenshots/05-ejs-admin-products.png) | ![React admin products](../docs/screenshots/08-react-products.png) |

### REST API
JWT authentication, product / category / order endpoints, change-password — see [REST API](#rest-api) below.

### Mobile app
The Android app in [`../mobile-app`](../mobile-app/README.md) uses the admin endpoints below for its admin area and the
customer endpoints under `/api/shop` for the shop. The built APK is served from `public/downloads/mern-shop.apk`
and linked from the home page (**Download the Android app**).

## Setup

**Requirements:** Node.js 20.19+ (22 LTS recommended) and MongoDB.

```bash
npm install                  # backend dependencies
node seed.js                 # sample data (see warning)
npm run dev                  # http://localhost:5000  (nodemon)  — or: npm start
```

> ⚠️ `seed.js` **deletes all orders, users, categories and products** first. It only runs against a local database
> (`localhost` / `127.0.0.1`) unless you set `SEED_FORCE=yes`.

The seeder creates **4 categories** (soft toys, building & learning toys, girls dresses, boys outfits) and
**28 products**, 8 of them marked as featured, with sample images from `public/images/seed/`
(see [`CREDITS.md`](public/images/seed/CREDITS.md)). Accounts:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@example.com` | `password123` |
| Customer | `user@example.com` | `password123` |

### React admin

```bash
cd react-app
npm install
npm run build        # builds to react-app/dist, served by Express at /react-admin
```

Open <http://localhost:5000/react-admin> and sign in with the admin account. Details in
[react-app/README.md](react-app/README.md).

## Configuration

Settings live in `config/default.json` and are read with the [`config`](https://www.npmjs.com/package/config) package.
Environment variables **override** the file (mapping in `config/custom-environment-variables.json`):

| Environment variable | Config key | Default | Purpose |
|---|---|---|---|
| `NODE_SHOP_PORT` | `port` | `5000` | HTTP port |
| `NODE_SHOP_MONGO_URI` | `mongoURI` | `mongodb://127.0.0.1:27017/mern-fullstack-ecommerce` | Database connection |
| `NODE_SHOP_JWT_SECRET` | `jwtSecret` | example value | Signs API tokens — **set your own in production** |
| `NODE_SHOP_SESSION_SECRET` | `sessionSecret` | `secret` | Signs session cookies — **set your own in production** |

The `NODE_SHOP_` prefix keeps these names from clashing with other apps on the same machine. Never commit real
secrets: put them in environment variables (or a git-ignored `config/local.json`).

## Project structure

```text
web-app/
├── config/
│   ├── default.json                      # defaults (safe to commit)
│   └── custom-environment-variables.json # which env vars override which keys
├── middlewares/        # auth (session), apiAuth (JWT, admin) and userAuth (JWT, any user), global locals
├── models/             # Mongoose models: User, Category, Product (featured flag), Order
├── public/             # static files: css, images/seed, uploads, downloads (Android APK)
├── react-app/          # React admin source; build output goes to react-app/dist
├── routes/
│   ├── index.js        # home page (loads featured products)
│   ├── auth/           # login / register
│   ├── shop/           # shop, cart, checkout
│   ├── admin/          # EJS admin: dashboard, products, categories, orders, change password
│   └── api/            # JWT REST API (admin routes) + shop.js (customer routes for the mobile app)
├── views/
│   ├── layout.ejs      # storefront layout (navbar with dynamic category menu)
│   ├── admin-layout.ejs
│   ├── partials/product-card.ejs   # reusable product card
│   └── index.ejs       # home page
├── seed.js             # sample data
└── server.js           # entry point: middleware order, route mounting, /react-admin
```

## How a request flows (server.js)

1. Body parsers and **static files** (`public/`, and the built React app under `/react-admin`)
2. Cookies and **session**, then the **global middleware** (flash messages, current user, categories, cart count)
3. Storefront routes (`/`, `/shop`, `/cart`, …), **admin routes** (`/admin`, guarded by `ensureAdmin`) and **API routes** (`/api`)
4. A 404 page for everything else

## REST API

Base URL `/api`. Admin endpoints need the header `x-auth-token: <TOKEN>` (admins only).

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth` | – | Log in, returns `{ "token": "…" }` |
| POST | `/api/auth/change-password` | admin | Body: `currentPassword`, `newPassword` (min 8 chars) |
| GET | `/api/products` | – | All products; add `?featured=true` for featured only |
| POST | `/api/products` | admin | Multipart form: `name`, `description`, `price`, `category`, `featured`, `image` |
| PUT | `/api/products/:id` | admin | Update any of those fields |
| DELETE | `/api/products/:id` | admin | Delete a product |
| GET | `/api/categories` | – | All categories |
| POST | `/api/categories` | admin | Body: `name`, `description` |
| DELETE | `/api/categories/:id` | admin | Delete a category |
| GET | `/api/orders` | admin | All orders |
| GET | `/api/orders/:id` | admin | One order |
| PUT | `/api/orders/:id/status` | admin | Update order status |

Try it quickly:

```bash
TOKEN=$(curl -s -X POST localhost:5000/api/auth -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')

curl "localhost:5000/api/products?featured=true"
curl localhost:5000/api/orders -H "x-auth-token: $TOKEN"
```

### Customer API for the mobile app (`/api/shop`)

Customer routes send the same `x-auth-token` header; they accept **any logged-in user** (`middlewares/userAuth.js`), while the
admin routes above use `apiAuth`, which also requires `role === 'admin'`.

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/shop/register` | – | Create a customer account, returns `{ token, user }` |
| POST | `/api/shop/login` | – | Log in, returns `{ token, user }` |
| GET | `/api/shop/me` | user | Current user (also validates a saved token) |
| GET | `/api/shop/home` | – | `{ categories, featured }` for the home screen |
| GET | `/api/shop/products` | – | `?category=<slug>&search=<text>&page=<n>` → `{ products, page, totalPages, total }` |
| GET | `/api/shop/products/:id` | – | One product |
| POST | `/api/shop/orders` | user | Body: `items: [{ productId, quantity }]`, `shippingInfo: { address, city, zip }`. Prices are read from the database |
| GET | `/api/shop/orders` | user | The logged-in user's own orders |

A [`postman_collection.json`](postman_collection.json) is included for testing the API in Postman.

## Deployment (what the author uses)

- The app runs under **pm2** on a Linux server behind **nginx**.
- Secrets are supplied as `NODE_SHOP_*` environment variables (pm2 ecosystem file), not committed files.
- Deployment is manual: on the server `git pull`, run `npm install --production` in `web-app`, `npm ci && npm run build`
  in `web-app/react-app` (this builds the React admin into `react-app/dist`), then reload pm2.
- Run `node seed.js` on the server only if you really want to replace its data.

## Learning objectives

1. **Middleware pipeline** — see how `global.js` and `auth.js` prepare data and protect routes.
2. **Relational data** — `populate()` links products to categories and orders to users.
3. **Sessions vs JWT** — compare cookie sessions (EJS) with token auth (API and React).
4. **Two UIs, one backend** — server-rendered admin vs a React SPA consuming `/api`.
5. **File uploads** — `multer` handles multipart forms for product images.
6. **Configuration** — defaults in a file, secrets from environment variables.
7. **Seeding & deployment** — repeatable sample data and an automated deploy workflow.
