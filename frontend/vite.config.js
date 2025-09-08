import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),],

  server: {
    host: true,  // Listen on all addresses
    port: 3000,
  },

  preview: {
    host: true,
    port: 3000,
  },

  build: {
    outDir: 'dist'
  }
})
