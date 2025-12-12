import type { UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createBaseConfig } from './base';
import { mergeConfig } from 'vite';

export function createReactConfig(root: string = process.cwd()): UserConfig {
  const baseConfig = createBaseConfig(root);

  return mergeConfig(baseConfig, {
    plugins: [react()],
    optimizeDeps: {
      include: ['react', 'react-dom'],
    },
  });
}
