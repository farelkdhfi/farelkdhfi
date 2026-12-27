import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  // three.js is its own lazily loaded chunk of about 590 kB (150 kB gzipped).
  build: { chunkSizeWarningLimit: 650 },
})
