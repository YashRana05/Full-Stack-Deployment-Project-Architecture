import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    target: 'es2022',
    // production performance defaults
    minify: 'esbuild'
  },
  server: {
    port: 5173,
  },
})


