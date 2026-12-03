# src/

All the app code, split by job.

| Item | What it is |
|---|---|
| `config.js` | `API_URL`: where the Express server is (the live shop by default, overridable with `EXPO_PUBLIC_API_URL`). |
| `api.js` | The one `fetch` helper every screen uses (adds the `x-auth-token` header, 15-second timeout, readable errors), plus `imageUrl()` and `money()`. |
| `theme.js` | Colours shared by all screens. |
| [`context/`](context/README.md) | Login state and cart state shared by all screens. |
| [`navigation/`](navigation/README.md) | The whole navigation tree in one file. |
| [`components/`](components/README.md) | Reusable buttons, inputs, cards. |
| [`screens/`](screens/README.md) | One file per screen: `OnboardingScreen.js`, [`shop/`](screens/shop/README.md), [`admin/`](screens/admin/README.md). |

## Packages used in these files

| Package | What it does here |
|---|---|
| `react`, `react-native` | The UI library and the native components (`View`, `Text`, `FlatList`, `Pressable`, ...). |
| `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs` | Screens, back stack and tab bars. |
| `react-native-screens`, `react-native-safe-area-context` | Required by React Navigation; `SafeAreaView` keeps content out of the status bar and notch. |
| `@react-native-async-storage/async-storage` | Small key-value storage on the phone (saved login, cart, "intro seen"). |
| `expo-image-picker` | Lets the admin choose a product photo from the gallery. |
| `@expo/vector-icons` (with `expo-font`) | The Ionicons icon set used in tabs and buttons. |
| `expo-splash-screen` | Keeps the logo splash visible until the app is ready (`App.js`). |
| `expo-status-bar` | Controls the colour of the phone's status bar icons. |
| `expo` | The toolchain: Metro bundler, Expo Go, `expo prebuild` for the Android project. |
