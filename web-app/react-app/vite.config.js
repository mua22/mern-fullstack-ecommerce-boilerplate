import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The built app is served by Express under /react-admin (see server.js)
  base: '/react-admin/',
  server: {
    // During "npm run dev" forward API calls and images to the Express server
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000',
      '/images': 'http://localhost:5000',
    },
  },
})
