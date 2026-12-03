// Where the app finds the Express server.
//
// By default it talks to the live demo shop. To use YOUR server while developing,
// start the app with an environment variable (Expo reads EXPO_PUBLIC_* at build time):
//
//   Android emulator:   EXPO_PUBLIC_API_URL=http://10.0.2.2:5000 npx expo start
//   Real phone (Wi-Fi): EXPO_PUBLIC_API_URL=http://192.168.1.20:5000 npx expo start
//
// (10.0.2.2 is the emulator's name for "the computer the emulator runs on".)
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || 'https://shop.usmanlive.com').replace(/\/$/, '');
