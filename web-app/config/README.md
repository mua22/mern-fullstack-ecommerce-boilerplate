# config/

Settings for the server, read with the [`config`](https://www.npmjs.com/package/config) package
(`const config = require('config'); config.get('mongoURI')`).

| File | What it is |
|---|---|
| `default.json` | Default values that are safe to commit: `port`, `mongoURI`, `jwtSecret`. |
| `custom-environment-variables.json` | Says which **environment variable** overrides which setting, so secrets never have to live in a file. |

## Environment variables

| Variable | Overrides | Purpose |
|---|---|---|
| `NODE_SHOP_PORT` | `port` | HTTP port |
| `NODE_SHOP_MONGO_URI` | `mongoURI` | MongoDB connection string |
| `NODE_SHOP_JWT_SECRET` | `jwtSecret` | Secret used to sign login tokens (JWT) |
| `NODE_SHOP_SESSION_SECRET` | `sessionSecret` | Secret used to sign session cookies |

The `NODE_SHOP_` prefix stops these names clashing with other apps on the same machine.

## Packages used here

| Package | What it does here |
|---|---|
| `config` | Loads `default.json`, then applies environment-variable overrides. Files named `local.json` or `production.json` would also be loaded, but they are git-ignored on purpose (they would hold real secrets). |
