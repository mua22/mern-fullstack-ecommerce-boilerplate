# views/partials/

Small reusable pieces, pulled into other views with `<%- include('partials/product-card', { product }) %>`.

| File | What it is |
|---|---|
| `product-card.ejs` | One product card (image, category, name, price, **Featured** badge). Used by the home page and the shop list, so a design change happens in one place. |

No extra packages: only EJS.
