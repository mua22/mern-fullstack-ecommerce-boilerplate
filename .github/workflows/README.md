# .github/workflows/

| File | What it does |
|---|---|
| `deploy.yml` | Runs on every push to `main`: connects to the server over SSH (`appleboy/ssh-action`), pulls the code, runs `npm install --production` in `web-app`, **builds the React admin** (`react-app`), and reloads the app with `pm2`. |

The host, user and SSH key come from **repository secrets** (`VPS_HOST`, `VPS_USERNAME`, `VPS_SSH_KEY`), never from the code.
The mobile app is **not** built here; build the APK on your own computer (see [mobile-app](../../mobile-app/README.md)).
