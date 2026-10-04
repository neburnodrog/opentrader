import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The daemon serves this directory as static files (app/src/api/up/daemon.ts).
  build: { outDir: "../app/frontend", emptyOutDir: true },
  server: { proxy: { "/api": "http://localhost:8000" } },
});
