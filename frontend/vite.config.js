import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The backend is served by FastAPI on port 8000 and has no CORS middleware.
// Proxying in development keeps requests same-origin and leaves main.py untouched.
const backendProxy = {
  '/api': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: backendProxy,
  },
  preview: {
    port: 4173,
    proxy: backendProxy,
  },
})
