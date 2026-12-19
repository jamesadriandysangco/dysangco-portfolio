import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    watch: {
      // Wait until a file finishes saving before reloading, so a half-written
      // file is never picked up.
      awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 50 },
    },
  }
})
