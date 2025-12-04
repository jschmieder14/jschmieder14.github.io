import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    historyApiFallback: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // Your Node.js backend address
        changeOrigin: true,
        secure: false
        // rewrite: (path) => path.replace(/^\/api/, '') // Optional: remove '/api' prefix before forwarding
      }
    }
  },
  build: {
    outDir: 'dist'
  }
});

