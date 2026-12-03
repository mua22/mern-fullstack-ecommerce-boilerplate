# public/

Static files. Express serves this folder as-is (`app.use(express.static('public'))`), so `public/css/style.css` is available at `/css/style.css`.

| Folder | Contents |
|---|---|
| `css/` | `style.css` (storefront) and `admin.css` (admin panel) |
| `images/` | Site images: the seeded product pictures (`seed/`) and the mobile app icon |
| `uploads/` | Photos uploaded through the admin (created at runtime, not in git) |
| `downloads/` | The Android app, `mern-shop.apk` |

No packages: these are plain files. (`express.static` is part of Express.)
