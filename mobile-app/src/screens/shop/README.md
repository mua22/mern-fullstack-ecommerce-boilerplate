# src/screens/shop/

The **customer** section. It calls the new `/api/shop/*` routes.

| File | Screen | API |
|---|---|---|
| `HomeScreen.js` | Hero, category tiles, featured products | `GET /api/shop/home` |
| `ShopScreen.js` | Search box, category chips, 2-column grid with "load more" | `GET /api/categories`, `GET /api/shop/products?category=&search=&page=` |
| `ProductDetailScreen.js` | Large picture, quantity stepper, add to cart | `GET /api/shop/products/:id` |
| `CartScreen.js` | Change quantities, remove, total, go to checkout | none (cart is on the phone) |
| `CheckoutScreen.js` | Shipping details, place order | `POST /api/shop/orders` |
| `LoginScreen.js` | Log in or create an account (one screen, two modes) | `POST /api/shop/login`, `POST /api/shop/register` |
| `AccountScreen.js` | Profile, My orders, Admin area, replay intro, log out | none |
| `MyOrdersScreen.js` | The user's order history | `GET /api/shop/orders` |

## Packages used here

| Package | What it does here |
|---|---|
| `react-native` | `FlatList`, `ScrollView`, `RefreshControl` (pull to refresh), `Alert`, `Pressable`. |
| `react-native-safe-area-context` | `SafeAreaView` on the tab screens. |
| `@expo/vector-icons` | Trash and row icons. |
