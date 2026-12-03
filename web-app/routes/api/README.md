# routes/api/

The **JSON REST API**, mounted at `/api`. Three clients use it: the React admin, the mobile app and anything you call with Postman or `curl`.
Send the login token in the `x-auth-token` header.

| File | Base path | Who can call it | Used by |
|---|---|---|---|
| `auth.js` | `/api/auth` | `POST /` is public (login, returns a JWT); `POST /change-password` needs an admin token | React admin, mobile admin area |
| `products.js` | `/api/products` | `GET` public; create / update / delete need an admin token | React admin, mobile admin area |
| `categories.js` | `/api/categories` | `GET` public; create / delete need an admin token | React admin, mobile admin area |
| `orders.js` | `/api/orders` | admin only | React admin, mobile admin area |
| `shop.js` | `/api/shop` | register / login / catalogue are public; orders and `me` need **any** logged-in user | Mobile app, shop section |

`shop.js` was added for the mobile app: `register`, `login`, `me`, `home`, `products` (search, category filter, paging), `products/:id` and `orders`.
The full table is in the [web-app README](../../README.md#customer-api-for-the-mobile-app-apishop).
The server **never trusts prices sent by a client**: `POST /api/shop/orders` reads the price of each product from the database.

## Packages used here

| Package | What it does here |
|---|---|
| `jsonwebtoken` | `jwt.sign()` creates the token at login (`auth.js`, `shop.js`). |
| `bcryptjs` | Hashes and compares passwords (`auth.js`, `shop.js`). |
| `multer` | Accepts product images in `products.js`. |
| `config` | Reads the JWT secret. |
