# routes/admin/

The **server-rendered admin panel** (`/admin`). All of it is protected by `ensureAdmin` in `server.js`.
It does the same job as the React admin (`../../react-app`) but with EJS views and HTML forms.

| File | Routes | Notes |
|---|---|---|
| `index.js` | `GET /admin`, `GET/POST /admin/change-password` | Dashboard counts; password change (minimum 8 characters) |
| `products.js` | list, `new`, `edit/:id`, `delete/:id` | Image upload, **Featured** checkbox |
| `categories.js` | list, `new`, `edit/:id`, `delete/:id` | |
| `orders.js` | list, details, `status/:id` | Change an order's status |

## Packages used here

| Package | What it does here |
|---|---|
| `multer` | `products.js` receives the uploaded product photo (`multipart/form-data`) and saves it in `public/uploads/products`. |
| `bcryptjs` | `index.js` verifies the current password and hashes the new one. |
| `fs`, `path` (built into Node) | `products.js` removes an old image file when a product is deleted. |
