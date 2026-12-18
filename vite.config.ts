import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The three.js scene is a lazy chunk (~250 kB gzip) loaded after the page is readable.
    chunkSizeWarningLimit: 1000,
  },
})
