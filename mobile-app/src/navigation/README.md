# src/navigation/

| File | What it is |
|---|---|
| `index.js` | The whole navigation tree. **Root stack:** `ShopArea` (bottom tabs: Home, Shop, Cart, Account), `AdminArea` (dark-header tabs: Dashboard, Products, Categories, Orders, Settings, plus the product form) and screens that open on top (`ProductDetail`, `Login`, `Checkout`, `MyOrders`, `Intro`). `AdminArea` shows the admin login until the user is an admin. |

## Packages used here

| Package | What it does here |
|---|---|
| `@react-navigation/native` | `NavigationContainer` and the theme. |
| `@react-navigation/native-stack` | `createNativeStackNavigator`: screens that slide in and out with a back button. |
| `@react-navigation/bottom-tabs` | `createBottomTabNavigator`: the tab bars (with the cart badge). |
| `@expo/vector-icons` | Ionicons for the tab icons. |
| `expo-status-bar` | Makes status-bar icons white while the dark admin screens are open. |
