# views/

EJS templates: HTML with `<% %>` tags for data. Routes call `res.render('shop/index', { products })`.

| Item | What it is |
|---|---|
| `layout.ejs` | The **storefront** layout: navbar (with the dynamic Categories menu), flash messages, footer. Every storefront page is rendered inside it. |
| `admin-layout.ejs` | The layout for the admin panel (sidebar). |
| `index.ejs` | Home page: hero, category tiles, featured products, mobile-app download banner. |
| [`shop/`](shop/README.md) | Shop list, product, cart, checkout |
| [`auth/`](auth/README.md) | Login and register forms |
| [`admin/`](admin/README.md) | Admin pages |
| [`partials/`](partials/README.md) | Small pieces included in other views |

## Packages used here

| Package | What it does here |
|---|---|
| `ejs` | The template engine. |
| `express-ejs-layouts` | Wraps each page in `layout.ejs` (or `admin-layout.ejs`) automatically. |
