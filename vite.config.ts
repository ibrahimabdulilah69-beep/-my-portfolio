import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(__dirname) },
      { find: "@/components", replacement: path.resolve(__dirname, "components") },
      { find: "@/hooks", replacement: path.resolve(__dirname, "hooks") },
      { find: "@/pages", replacement: path.resolve(__dirname, "pages") },
    ],
  },
});
