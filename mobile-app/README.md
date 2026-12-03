# mobile-app — MERN Shop for Android (React Native + Expo)

A React Native app that talks to the same Express server as the website and the React admin. **Plain JavaScript, no TypeScript.** It has two separate sections:

| Section | Who uses it | Which API it calls |
|---|---|---|
| **Shop** (Home, Shop, Cart, Account) | Customers | New customer routes: `/api/shop/*` |
| **Admin area** (Dashboard, Products, Categories, Orders, Settings) | Shop administrators | The *same* routes as the React admin: `/api/auth`, `/api/products`, `/api/categories`, `/api/orders` |

The release build points at **<https://shop.usmanlive.com>**. The finished Android app can be downloaded from the website's home page, or from [`mern-shop.apk`](mern-shop.apk) in this folder.

![Splash screen and the first onboarding screens](../docs/screenshots/mobile-01-intro.png)

## Screens

**Shop**

![Home, shop list, product details and cart](../docs/screenshots/mobile-02-shop.png)

![Login, checkout, my orders and account](../docs/screenshots/mobile-03-account.png)

**Admin area** (open it from *Account → Admin area*, then sign in as an administrator)

![Admin login, dashboard, products and the edit-product form](../docs/screenshots/mobile-04-admin.png)

![Categories, orders and settings in the admin area](../docs/screenshots/mobile-05-admin-more.png)

- **Splash screen and onboarding** — the logo splash is configured in `app.json`; the four intro slides are in `src/screens/OnboardingScreen.js` and are shown only on the first launch (*Account → Show the intro again* replays them).
- **Shop** — featured products and category tiles on Home, search + category filter + paging in Shop, a cart that is saved on the phone, and checkout that creates an order.
- **Admin area** — dashboard counts, add / edit / delete products (with a photo from the gallery and a *Featured* switch), categories, order status updates and *Change password*.

## Run it while you develop

You need [Node.js](https://nodejs.org) 20.19+ and the Express server from [`../web-app`](../web-app/README.md) running with seeded data (`node seed.js`, `npm run dev`).

```bash
cd mobile-app
npm install
npx expo start
```

Then open the app on a phone with the **Expo Go** app (scan the QR code), or press `a` to open an Android emulator.

By default the app talks to the live demo server. To use **your own** server, set `EXPO_PUBLIC_API_URL` before starting:

```bash
# Android emulator ("10.0.2.2" means "the computer the emulator runs on")
EXPO_PUBLIC_API_URL=http://10.0.2.2:5000 npx expo start

# Real phone on the same Wi-Fi (use your computer's IP address)
EXPO_PUBLIC_API_URL=http://192.168.1.20:5000 npx expo start
```

On Windows PowerShell: `$env:EXPO_PUBLIC_API_URL = "http://10.0.2.2:5000"` and then `npx expo start`.

Sign in with the seeded accounts: customer `user@example.com`, admin `admin@example.com` (see the main README for the passwords, and change them before going public).

## Build the Android APK

The `android/` folder is **generated** from `app.json` (Expo calls this *prebuild*), so it is not stored in git. You need the Android SDK and JDK 17 or newer.

```bash
cd mobile-app
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleRelease          # Windows: gradlew.bat assembleRelease
```

The APK is created at `android/app/build/outputs/apk/release/app-release.apk`. Copy it to `mobile-app/mern-shop.apk` and to `web-app/public/downloads/mern-shop.apk` so the website can offer it.

> The release APK is signed with the debug key that Expo generates. That is fine for a class demo; for the Play Store you would create your own signing key (or use EAS Build).

## How it works

```text
mobile-app/
├── App.js                      # providers + splash screen + "show onboarding once"
├── app.json                    # name, package id, icon, splash screen
├── assets/                     # logo, adaptive icon, splash image
└── src/
    ├── config.js               # API_URL (live server by default)
    ├── api.js                  # one fetch helper: adds the x-auth-token header, handles errors
    ├── theme.js                # colours shared by every screen
    ├── context/
    │   ├── AuthContext.js      # login, register, adminLogin, logout; token saved in AsyncStorage
    │   └── CartContext.js      # cart kept on the phone (AsyncStorage)
    ├── navigation/index.js     # ShopArea tabs, AdminArea tabs, screens that open on top
    ├── components/ui.js        # Button, Field, Chip, ProductCard, useLoad ...
    └── screens/
        ├── OnboardingScreen.js
        ├── shop/               # Home, Shop, ProductDetail, Cart, Checkout, Login, Account, MyOrders
        └── admin/              # AdminLogin, Dashboard, Products, ProductForm, Categories, Orders, More
```

Things worth reading, in this order:

1. `src/api.js` — every network call goes through this 40-line helper.
2. `src/context/AuthContext.js` — how a JWT is stored, restored on start-up and checked with `GET /api/shop/me`. Customers log in with `POST /api/shop/login`; administrators use `POST /api/auth`, exactly like the React admin.
3. `src/navigation/index.js` — one file describes the whole app: two tab bars (shop and admin) inside one stack. The admin area shows the admin login until `isAdmin` is true.
4. `src/screens/admin/ProductFormScreen.js` — uploading an image with `FormData`, the same multipart request the web admin sends.

## New API routes used by the shop

These were added to Express for the mobile app (`web-app/routes/api/shop.js`):

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/shop/register` | – | Create a customer account, returns `{ token, user }` |
| POST | `/api/shop/login` | – | Log in, returns `{ token, user }` |
| GET | `/api/shop/me` | user | Who am I? (validates a saved token) |
| GET | `/api/shop/home` | – | Categories + featured products for the home screen |
| GET | `/api/shop/products` | – | List with `?category=<slug>&search=<text>&page=<n>` |
| GET | `/api/shop/products/:id` | – | One product |
| POST | `/api/shop/orders` | user | Place an order (`items`, `shippingInfo`); prices come from the database |
| GET | `/api/shop/orders` | user | The logged-in user's orders |
