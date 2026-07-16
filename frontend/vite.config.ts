import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    // Requests an /api werden an den Booking Service weitergereicht.
    // So spricht der Browser nur mit dem 5173-Origin (kein extra Port-Forwarding,
    // kein CORS). Ziel per BACKEND_URL überschreibbar.
    proxy: {
      "/api": {
        target: process.env.BACKEND_URL ?? "http://localhost:3000",
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api/, ""),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
