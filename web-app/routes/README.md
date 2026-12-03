# routes/

Every URL the server answers. `server.js` mounts each folder at a path:

| Folder / file | Mounted at | Auth | Returns |
|---|---|---|---|
| `index.js` | `/` | none | The home page (loads featured products) |
| [`shop/`](shop/README.md) | `/shop`, `/product`, `/cart`, `/checkout` | session | EJS pages |
| [`auth/`](auth/README.md) | `/auth` | none | Login / register pages |
| [`admin/`](admin/README.md) | `/admin` | session + `ensureAdmin` | EJS admin pages |
| [`api/`](api/README.md) | `/api` | JWT (`x-auth-token`) | JSON (used by the React admin and the mobile app) |

Rule of thumb: **`admin/` + `shop/` + `auth/` answer with HTML, `api/` answers with JSON.**
