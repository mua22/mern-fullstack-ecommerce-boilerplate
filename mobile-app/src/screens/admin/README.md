# src/screens/admin/

The **administrator** section. It uses the *same* endpoints as the React admin (`../../../web-app/react-app`), so nothing new was needed on the server for it.

| File | Screen | API |
|---|---|---|
| `AdminLoginScreen.js` | Dark sign-in page; refuses non-admin accounts | `POST /api/auth` |
| `DashboardScreen.js` | Counts, pending orders, revenue | `GET /api/products`, `/api/categories`, `/api/orders` |
| `AdminProductsScreen.js` | Product list, delete, "+" to add | `GET`, `DELETE /api/products` |
| `ProductFormScreen.js` | Add / edit: name, description, price, category, **Featured** switch, photo | `POST` / `PUT /api/products` (multipart `FormData`) |
| `AdminCategoriesScreen.js` | Add and delete categories | `/api/categories` |
| `AdminOrdersScreen.js` | All orders; tap a status chip to update it | `GET /api/orders`, `PUT /api/orders/:id/status` |
| `AdminMoreScreen.js` | Change password, back to shop, log out | `POST /api/auth/change-password` |

## Packages used here

| Package | What it does here |
|---|---|
| `expo-image-picker` | `launchImageLibraryAsync` in `ProductFormScreen.js` lets the admin pick a photo; its `uri` is appended to a `FormData` object. |
| `@react-navigation/native` | `useFocusEffect` reloads the list when you return from the form. |
| `@expo/vector-icons` | Icons in the headers and lists. |
| `react-native` | `Switch`, `FlatList`, `Alert`, `Image`. |
