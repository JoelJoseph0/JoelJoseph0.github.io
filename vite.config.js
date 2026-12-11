import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' makes the build work on any static host (GitHub Pages, Netlify, S3, a sub-folder...)
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
  },
})
