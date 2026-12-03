# views/shop/

Storefront pages, rendered inside `../layout.ejs`.

| File | Page |
|---|---|
| `index.ejs` | Product grid with pagination; also used for category pages |
| `product.ejs` | One product with an "Add to cart" button |
| `cart.ejs` | The cart (items come from a cookie) |
| `checkout.ejs` | Shipping details form |

Product cards come from [`../partials/product-card.ejs`](../partials/README.md). No extra packages: only EJS.
