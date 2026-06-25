import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    host: "0.0.0.0",
    port: 3000,
    open: true
  },

  preview: {
    host: "0.0.0.0",
    port: 3000
  },

  build: {
    outDir: "dist",
    sourcemap: false,
    emptyOutDir: true
  },

  resolve: {
    extensions: [".js", ".jsx", ".json"]
  },

  define: {
    __APP_VERSION__: JSON.stringify("1.0.0")
  }
});