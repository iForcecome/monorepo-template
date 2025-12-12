import type { UserConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createBaseConfig } from './base';
import { mergeConfig } from 'vite';

export function createVueConfig(root: string = process.cwd()): UserConfig {
  const baseConfig = createBaseConfig(root);

  return mergeConfig(baseConfig, {
    plugins: [vue()],
    optimizeDeps: {
      include: ['vue'],
    },
  });
}
