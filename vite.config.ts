import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import zipPack from 'vite-plugin-zip-pack'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    zipPack({
      outDir: 'dist',
      outFileName: 'wordsy.zip',
    })
  ],
  server: {
    watch: {
      usePolling: true,
      interval: 100,
    },
  }
})
