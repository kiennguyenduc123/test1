import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 2000,
    rollupOptions:{
      maxParallelFileOps: 2
      }, 
    },
   server: {
    port: 3001,
  },
  optimizeDeps: {
    include: [], // Pre-bundle specific dependencies if needed
  },
})
