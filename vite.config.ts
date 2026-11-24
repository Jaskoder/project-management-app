import path from "path";
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  resolve: {
    alias: {
      "@": path.join(__dirname, "./src"),
      "@components": path.join(__dirname, "./src", "components"),
      "@pages": path.join(__dirname, "./src", "pages"),
      "@uis": path.join(__dirname, "./src", "components", "uis"),
      "@app": path.join(__dirname, "./src", "pages", "app"),
      "@hooks": path.resolve(__dirname, "./src", "hooks"),
      "@supabasedir": path.resolve(__dirname, "./src", "supabase"),
      "@features" : path.join(__dirname, "./src/pages/app/features"),
    }
  }
})
