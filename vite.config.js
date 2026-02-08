// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'  // ← this import was missing!

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),  // ← now this works
  ],
})