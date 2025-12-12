import { defineConfig, mergeConfig, type UserConfig } from 'vite';
import { createVueConfig } from './configs/vue';

export { createVueConfig };

export function defineVueConfig(config: UserConfig = {}): UserConfig {
  return defineConfig(mergeConfig(createVueConfig(), config));
}

export default defineVueConfig;
