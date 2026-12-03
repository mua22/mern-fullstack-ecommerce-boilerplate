# src/screens/

One file per screen.

| Item | What it is |
|---|---|
| `OnboardingScreen.js` | Four swipeable intro slides with animated dots and Skip / Next / Get started. Shown once on the first launch (`App.js` remembers it in AsyncStorage) and again from *Account > Show the intro again*. |
| [`shop/`](shop/README.md) | The customer section. |
| [`admin/`](admin/README.md) | The administrator section. |

Packages in `OnboardingScreen.js`: `react-native` (`Animated.FlatList` for the paging and the dots), `react-native-safe-area-context` and `@expo/vector-icons`.
