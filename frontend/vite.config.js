import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const frontendRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: frontendRoot,
  base: "./",
  publicDir: "showcase",
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
});
