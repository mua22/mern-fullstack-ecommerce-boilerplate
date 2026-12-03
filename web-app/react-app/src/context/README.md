# react-app/src/context/

| File | What it is |
|---|---|
| `AuthContext.jsx` | A React **context** that holds the logged-in admin. `login(email, password)` calls `POST /api/auth`, stores the JWT in `localStorage`, decodes its payload to read the `role` and refuses non-admins. `logout()` clears it. Any component can call `useAuth()`. |

Packages: `react` (`createContext`, `useContext`, `useState`) and the axios instance from `../services/api.js`. The JWT is decoded by hand (base64), so no JWT library is needed in the browser.
