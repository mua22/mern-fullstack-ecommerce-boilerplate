# views/admin/

Pages of the server-rendered admin panel, rendered inside `../admin-layout.ejs`.

| Item | Page |
|---|---|
| `dashboard.ejs` | Counts of products, categories, users and orders |
| `change-password.ejs` | Change the logged-in admin's password |
| `products/` | `index.ejs` (table), `new.ejs`, `edit.ejs` (with image upload and the **Featured** checkbox) |
| `categories/` | `index.ejs`, `new.ejs`, `edit.ejs` |
| `orders/` | `index.ejs` (list), `details.ejs` (one order and its status form) |

Each form posts to the matching route in [`../../routes/admin`](../../routes/admin/README.md). No extra packages: only EJS.
