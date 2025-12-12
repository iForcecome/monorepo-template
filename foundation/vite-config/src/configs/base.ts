import type { UserConfig } from 'vite';
import { resolve } from 'path';

export function createBaseConfig(root: string = process.cwd()): UserConfig {
  return {
    resolve: {
      alias: {
        '@': resolve(root, 'src'),
      },
    },
    server: {
      port: 3000,
      host: true,
      open: false,
    },
    build: {
      target: 'es2022',
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            // Vendor chunk for node_modules
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
    },
    optimizeDeps: {
      include: [],
      exclude: [],
    },
  };
}
