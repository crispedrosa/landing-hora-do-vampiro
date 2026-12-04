import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

// Vite: https://vitejs.dev/config/
// base "./" deixa todos os caminhos relativos: o site funciona no GitHub Pages
// (https://usuario.github.io/nome-do-repositorio/) sem precisar saber o nome do repositório.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
