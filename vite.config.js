import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Saat development, request /api/chat diteruskan ke server.js (port 3000)
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
