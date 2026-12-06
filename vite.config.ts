import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base: the built site works from any GitHub Pages sub-path.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5310, strictPort: true },
  preview: { port: 4310, strictPort: true },
  // One page, one bundle: React and Motion make up most of it (about 160 KB gzipped), so splitting it buys little.
  build: { chunkSizeWarningLimit: 600 },
})
