# routes/shop/

The customer-facing website (server-rendered with EJS, login kept in a session).

| File | Routes | Notes |
|---|---|---|
| `index.js` | `GET /shop`, `GET /shop/category/:slug`, `GET /product/:slug` | Product list with pagination (6 per page), category pages, product details |
| `cart.js` | `GET /cart`, `GET /cart/add/:id`, `POST /cart/remove/:id` | The cart is stored in a **cookie**, not in the database |
| `checkout.js` | `GET /checkout`, `POST /checkout` | Needs login; turns the cart into an `Order` and clears the cookie |

## Packages used here

| Package | What it does here |
|---|---|
| `express` | `express.Router()` groups these routes. |
| `cookie-parser` (set up in `server.js`) | Makes `req.cookies.cart` available. |
