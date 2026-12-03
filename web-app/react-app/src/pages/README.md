# react-app/src/pages/

One component per screen. Each loads its data from the REST API in `useEffect` and keeps it in `useState`.

| File | Screen | API calls |
|---|---|---|
| `LoginPage.jsx` | Admin sign-in | `POST /api/auth` (through `AuthContext`) |
| `Dashboard.jsx` | Counts of products, categories and orders | `GET /api/products`, `/categories`, `/orders` |
| `ProductList.jsx` | Table, add / **edit** / delete dialog, image upload, **Featured** switch | `/api/products` (`GET`, `POST`, `PUT`, `DELETE`) |
| `CategoryList.jsx` | List, add, delete | `/api/categories` |
| `OrderList.jsx` | Orders and status updates | `GET /api/orders`, `PUT /api/orders/:id/status` |
| `ChangePassword.jsx` | Change the admin's password | `POST /api/auth/change-password` |

## Packages used in these files

`@mui/material` (Table, Dialog, TextField, Switch, ...), `@mui/icons-material` (Edit, Delete, Add), `notistack` (`useSnackbar`) and `react`.
