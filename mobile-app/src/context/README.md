# src/context/

A React **context** shares state with every screen without passing props down. Each file has a Provider (wrapped around the app in `App.js`) and a hook.

| File | Hook | What it holds |
|---|---|---|
| `AuthContext.js` | `useAuth()` | `user`, `isAdmin`, `loading`, and `login`, `register`, `adminLogin`, `logout`. The JWT is saved in AsyncStorage and checked with `GET /api/shop/me` when the app starts. `adminLogin` uses `POST /api/auth`, the same endpoint as the React admin, and reads the role from the token. |
| `CartContext.js` | `useCart()` | `items`, `count`, `total`, and `add`, `setQuantity`, `remove`, `clear`. The cart lives on the phone and is saved after every change. |

## Packages used here

| Package | What it does here |
|---|---|
| `@react-native-async-storage/async-storage` | `getItem` / `setItem` / `removeItem` for the saved login and cart. |
| `react` | `createContext`, `useContext`, `useState`, `useEffect`. |
