# react-app — React admin panel

A **React single-page app** (Vite + Material UI) for managing the shop. It has **no database of its own**: every
screen calls the Express **REST API** (`/api/*`) with a JWT. After `npm run build`, the Express server serves the
result at **`/react-admin`**, so the whole project runs from one server and one port.

![React admin dashboard](../../docs/screenshots/07-react-dashboard.png)

## Screens

| Login | Products |
|---|---|
| ![Login](../../docs/screenshots/06-react-login.png) | ![Products](../../docs/screenshots/08-react-products.png) |

| Edit product (with Featured switch) | Change password |
|---|---|
| ![Edit product](../../docs/screenshots/09-react-edit-product.png) | ![Change password](../../docs/screenshots/10-react-change-password.png) |

- **Dashboard** — product, category and order counts
- **Products** — list, add, **edit**, delete, upload an image, mark as **Featured** (shown on the shop home page)
- **Categories** — list, add, delete
- **Orders** — view orders and update their status
- **Change Password**
- **Admin only** — customers who log in here are told the area is for administrators

## Run it

The Express server must be running (see the [web-app README](../README.md)) with the database seeded.

### Option A — production style (served by Express)

```bash
npm install
npm run build          # creates react-app/dist
```

Open <http://localhost:5000/react-admin> and sign in with `admin@example.com` / `password123`
(the seeded admin). Rebuild after every code change.

### Option B — development with hot reload

```bash
npm install
npm run dev            # http://localhost:5173/react-admin/
```

Vite proxies `/api`, `/uploads` and `/images` to Express on port 5000 (`vite.config.js`), so the code is identical
in both options.

## How it plugs into Express

Four small settings make the two apps work together:

| Where | Setting | Why |
|---|---|---|
| `vite.config.js` | `base: '/react-admin/'` | Built files load from `/react-admin/assets/...` |
| `src/App.jsx` | `<Router basename="/react-admin">` | React Router routes live under that path |
| `src/services/api.js` | `baseURL: '/api'` (relative) | Same origin in production; proxied in development |
| `server.js` (Express) | `express.static('react-app/dist')` at `/react-admin` + a fallback to `index.html` | Serves the build and lets React Router handle deep links like `/react-admin/products` |

**Login flow**

1. The login form posts `email` and `password` to `POST /api/auth`.
2. Express checks the password and returns a **JWT**.
3. `AuthContext` stores the token in `localStorage` and decodes its payload to read the role.
4. An axios interceptor (`src/services/api.js`) adds `x-auth-token: <JWT>` to every request.
5. The API's `apiAuth` middleware verifies the token and requires `role === 'admin'`.

## Project structure

```text
react-app/
├── index.html
├── vite.config.js         # base path + dev proxy
└── src/
    ├── main.jsx           # entry: SnackbarProvider + App
    ├── App.jsx            # routes + ProtectedRoute
    ├── context/AuthContext.jsx   # login, logout, token handling
    ├── services/api.js    # axios instance with JWT interceptor
    ├── components/Layout.jsx     # app bar + side menu
    └── pages/             # Dashboard, ProductList, CategoryList, OrderList, ChangePassword, LoginPage
```

## Ideas to extend it

- Add an **edit** dialog to `CategoryList` (the API route would be `PUT /api/categories/:id`)
- Show a "featured" filter on the products table
- Replace `localStorage` with an HTTP-only cookie for the token
- Add pagination to the products table
