# MERN Fullstack E-Commerce Boilerplate

A small, readable **MERN-stack e-commerce app** built for teaching. It shows, in one codebase, how the
pieces of a real web application fit together:

- **MongoDB + Mongoose** for data (users, categories, products, orders)
- **Express** serving a **server-rendered storefront** (EJS) and a **REST API** (JWT)
- **A React admin app** (Vite + Material UI) that talks to the Express API and is **served by Express itself**
- **An Android app** (React Native + Expo, plain JavaScript) with a shop section for customers and an admin section, using the same API
- Two kinds of authentication side by side: **sessions** (storefront) and **JWT** (API / React)

> Live demo: <https://shop.usmanlive.com> &nbsp;·&nbsp; Course book: <https://cuinotes.com>

![Storefront home page](docs/screenshots/01-home.png)

## What you get

| Area | Technology | URL when running locally |
|---|---|---|
| Storefront (home, shop, categories, cart, checkout) | Express + EJS | <http://localhost:5000> |
| Server-rendered admin panel | Express + EJS | <http://localhost:5000/admin> |
| React admin panel (SPA) | React + Vite + MUI | <http://localhost:5000/react-admin> |
| REST API | Express + JWT | <http://localhost:5000/api> |
| Android app (shop + admin) | React Native + Expo | see [mobile-app](mobile-app/README.md) · [download the APK](mobile-app/mern-shop.apk) |

### Screenshots

| Category menu is built from the database | Admin links for logged-in admins |
|---|---|
| ![Category menu](docs/screenshots/02-category-menu.png) | ![Home page for an admin](docs/screenshots/03-home-admin-links.png) |

| EJS admin dashboard | React admin dashboard |
|---|---|
| ![EJS admin](docs/screenshots/04-ejs-admin-dashboard.png) | ![React admin](docs/screenshots/07-react-dashboard.png) |

More screenshots are in [`docs/screenshots`](docs/screenshots).

### Mobile app (Android)

![Mobile app: splash and onboarding](docs/screenshots/mobile-01-intro.png)

![Mobile app: shop](docs/screenshots/mobile-02-shop.png)

![Mobile app: admin area](docs/screenshots/mobile-04-admin.png)

## Repository structure

```text
.
├── web-app/              # The application (Express backend + EJS storefront + React admin)
│   ├── react-app/        # React admin SPA (built into react-app/dist and served at /react-admin)
│   ├── routes/ models/ views/ middlewares/ config/ public/
│   ├── seed.js           # Fills the database with sample categories and products
│   └── server.js         # Entry point
├── mobile-app/           # React Native (Expo) Android app: shop + admin, built APK: mern-shop.apk
└── docs/screenshots/     # Images used in the README files
```

👉 Full details, API reference and architecture notes: **[web-app/README.md](web-app/README.md)**
👉 How the React admin plugs into Express: **[web-app/react-app/README.md](web-app/react-app/README.md)**
👉 The Android app, how to run and build it: **[mobile-app/README.md](mobile-app/README.md)**

## Quick start

**Requirements:** [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended) and a running [MongoDB](https://www.mongodb.com/try/download/community)
(local install, or a free [Atlas](https://www.mongodb.com/atlas) cluster).

```bash
# 1. Get the code
git clone https://github.com/mua22/mern-fullstack-ecommerce-boilerplate.git
cd mern-fullstack-ecommerce-boilerplate/web-app

# 2. Install the backend
npm install

# 3. Put sample data in the database (see warning below)
node seed.js

# 4. Start the server  ->  http://localhost:5000
npm run dev
```

The default database is `mongodb://127.0.0.1:27017/mern-fullstack-ecommerce` (see `web-app/config/default.json`).
To use another database or port, set environment variables instead of editing files:

```bash
NODE_SHOP_MONGO_URI="mongodb://user:pass@host:27017/mydb" NODE_SHOP_PORT=4000 npm run dev
```

> ⚠️ **`node seed.js` deletes all users, categories, products and orders** before inserting sample data.
> It refuses to run against a non-local database unless you set `SEED_FORCE=yes`.

### Build the React admin (once)

The React admin is a separate app. Build it once and Express will serve it at `/react-admin`:

```bash
cd react-app
npm install
npm run build        # creates react-app/dist
cd ..
```

Then open <http://localhost:5000/react-admin>. (For live-reload while editing React code, run `npm run dev` inside
`react-app` instead and open <http://localhost:5173/react-admin/>.)

### Sample accounts (created by the seeder)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@example.com` | `password123` |
| Customer | `user@example.com` | `password123` |

> Change these before you put the app on a public server — use **Admin → Change Password**.

## Features

- Modern home page with hero, **dynamic category tiles** and **featured products**
- Product catalogue with categories, pagination, cookie-based cart and checkout
- Admin: products (with image upload and a **Featured** checkbox), categories, orders, **change password**
- REST API with JWT authentication, used by the React admin and the mobile app (`/api/shop/*` for customers)
- **Android app** with splash screen, onboarding, shop and admin sections — download it from the shop's home page
- Configuration through the `config` package, overridable with `NODE_SHOP_*` environment variables
- GitHub Actions workflow that deploys to a server over SSH

## Learning path

1. Run the app, then read `web-app/server.js` to see how requests flow through middleware to routes.
2. Open a model (`models/Product.js`) and follow it through a route, a view and the API.
3. Compare the EJS admin (`views/admin`) with the React admin (`react-app/src`) — same data, two architectures.
4. Open the mobile app (`mobile-app/src`) and see how the same API serves a third client.
5. Add something: a new field on `Product`, a new page, a new API route.

## License

ISC — free to use for learning and teaching.
