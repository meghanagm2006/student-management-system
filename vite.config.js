import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    base: '/eduapp-admin-1/',
    plugins: [react()],
    server: {
      port: 5173,
      // In development, "/api" calls are proxied to the Express backend,
      // so the browser talks to one origin and no CORS issues occur.
      proxy: {
        '/api': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:5000',
          changeOrigin: true,
        },
      },
    },
  };
});
