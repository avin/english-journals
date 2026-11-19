import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { pwa } from "./pwa/vite-plugin.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command, mode }) => ({
  base: "./",
  resolve: {
    alias: {
      "@": path.resolve(dirname, "src"),
    },
  },
  plugins: [react(), command === "build" && mode === "pwa" ? pwa() : viteSingleFile()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
}));
