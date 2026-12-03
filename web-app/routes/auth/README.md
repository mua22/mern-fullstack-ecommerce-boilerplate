# routes/auth/

Register, log in and log out for the **website** (session cookie).

| Route | What it does |
|---|---|
| `GET /auth/login`, `GET /auth/register` | Show the forms |
| `POST /auth/register` | Creates a user with a hashed password |
| `POST /auth/login` | Checks the password and stores the user in `req.session.user` |
| `GET /auth/logout` | Destroys the session |

The JSON version of login (for the React and mobile apps) is in [`../api`](../api/README.md).

## Packages used here

| Package | What it does here |
|---|---|
| `bcryptjs` | `bcrypt.hash()` when registering and `bcrypt.compare()` when logging in. Passwords are never stored as plain text. |
| `express-session` (set up in `server.js`) | Provides `req.session`. |
