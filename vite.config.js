import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Bump Safari baseline to 14.1 for esbuild >= 0.28 destructuring support
const buildTargets = ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14.1'];

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 3000,
    open: false
  },
  optimizeDeps: {
    esbuildOptions: {
      target: buildTargets
    }
  },
  build: {
    target: buildTargets,
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app-[hash].js',
        chunkFileNames: 'assets/chunk-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'assets/theme-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    }
  }
});
