import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/auth": {
        target: "http://BACKEND_URL",
        changeOrigin: true,
      },
      "/assets": {
        target: "http://BACKEND_URL",
        changeOrigin: true,
      },
      "/categories": {
        target: "http://BACKEND_URL",
        changeOrigin: true,
      },
    },
  },
});
