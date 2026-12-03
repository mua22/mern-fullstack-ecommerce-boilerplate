# react-app/src/services/

| File | What it is |
|---|---|
| `api.js` | One axios instance with `baseURL: '/api'` (relative, so it works behind Express in production and through Vite's proxy in development) and an interceptor that adds `x-auth-token: <JWT>` to every request. |

Package: `axios`.
