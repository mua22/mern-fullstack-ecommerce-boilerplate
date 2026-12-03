# middlewares/

Middleware = a function `(req, res, next)` that runs **before** a route handler. `server.js` decides the order they run in.

| File | What it does | Used by |
|---|---|---|
| `logger.js` | Prints `METHOD url` for every request. | Whole app |
| `global.js` | Builds `req.flash()` (one-time messages), and puts `user`, `categories` (for the menu) and the cart count into `res.locals` so every EJS view can use them. | Whole app |
| `auth.js` | `ensureAuthenticated` and `ensureAdmin` guard **session**-based pages (the storefront and `/admin`). | Storefront, EJS admin |
| `apiAuth.js` | Reads the `x-auth-token` header, verifies the JWT and requires `role === 'admin'`. Answers 401 / 403 as JSON. | Admin API routes (`/api/products`, `/api/orders`, ...) |
| `userAuth.js` | Same as `apiAuth.js` but lets **any logged-in user** through. | Customer API routes (`/api/shop/orders`, `/api/shop/me`) |

## Packages used here

| Package | What it does here |
|---|---|
| `jsonwebtoken` | `jwt.verify(token, secret)` checks the signature and expiry of the token in `apiAuth.js` and `userAuth.js`. |
| `config` | Reads the JWT secret (`config.get('jwtSecret')`). |
| `mongoose` | `global.js` loads the category list through the `Category` model. |

`global.js` and `auth.js` need no extra package: the flash messages are built by hand on top of `express-session`.
