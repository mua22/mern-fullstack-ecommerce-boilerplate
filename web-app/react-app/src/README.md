# react-app/src/

The source of the React admin app (built with Vite, served by Express at `/react-admin`).

| Item | What it is |
|---|---|
| `main.jsx` | Entry point: mounts `<App />` inside notistack's `SnackbarProvider` (toast messages). |
| `App.jsx` | The routes. `<Router basename="/react-admin">` tells React Router the app lives under that path. `ProtectedRoute` redirects to the login page when there is no admin token. |
| `index.css`, `App.css` | Global styles |
| [`pages/`](pages/README.md) | One file per screen |
| [`components/`](components/README.md) | Shared layout |
| [`context/`](context/README.md) | Login state shared with every screen |
| [`services/`](services/README.md) | The axios instance that calls `/api` |
| `assets/` | Images and logos used by the template |

## Packages used in these files

| Package | What it does here |
|---|---|
| `react`, `react-dom` | The UI library; `react-dom/client` mounts it in `main.jsx`. |
| `react-router-dom` | `BrowserRouter`, `Routes`, `Route`, `Navigate`, `useNavigate` in `App.jsx` and the pages. |
| `@mui/material`, `@mui/icons-material` | Material UI components (tables, dialogs, buttons) and icons. |
| `@emotion/react`, `@emotion/styled` | The styling engine Material UI needs (installed, not imported directly). |
| `notistack` | Toast messages ("Product saved") via `useSnackbar()`. |
| `axios` | HTTP calls to the API (in `services/api.js`). |
