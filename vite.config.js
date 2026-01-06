import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/rsliders-lazy-loading-and-performance-optimization/",
  plugins: [react()],
});
