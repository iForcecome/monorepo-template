import { defineConfig, mergeConfig, type UserConfig } from 'vite';
import { createReactConfig } from './configs/react';

export { createReactConfig };

export function defineReactConfig(config: UserConfig = {}): UserConfig {
  return defineConfig(mergeConfig(createReactConfig(), config));
}

export default defineReactConfig;
