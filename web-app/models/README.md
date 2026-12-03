# models/

Mongoose models: the shape of the data stored in MongoDB. One file = one collection.

| File | Collection | Main fields |
|---|---|---|
| `User.js` | users | `name`, unique `email`, hashed `password`, `role` (`user` or `admin`) |
| `Category.js` | categories | `name`, `slug` (made from the name), `description` |
| `Product.js` | products | `name`, `slug`, `description`, `price`, `image`, **`featured`** (shown on the home page), `category` (reference to a Category) |
| `Order.js` | orders | `user` (reference), `items[]` (product, quantity, price), `total`, `shippingInfo`, `status` (`pending`, `shipped`, `delivered`, `cancelled`) |

Relationships use `ObjectId` references; routes load the related document with `.populate('category')`.

## Packages used here

| Package | What it does here |
|---|---|
| `mongoose` | Defines the schemas and talks to MongoDB. |
| `slugify` | `Category.js` and `Product.js` create the URL-friendly `slug` ("Girls Dresses" becomes `girls-dresses`) in a `pre('save')` hook. |
