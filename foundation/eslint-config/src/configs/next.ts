import type { Linter } from 'eslint';
import { react } from './react';

export function next(): Linter.Config[] {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const nextPlugin = require('@next/eslint-plugin-next');

    return [
      ...react(),
      {
        plugins: {
          '@next/next': nextPlugin,
        },
        rules: {
          ...nextPlugin.configs.recommended.rules,
          ...nextPlugin.configs['core-web-vitals'].rules,
        },
      },
    ];
  } catch {
    console.warn('Next.js ESLint plugin not found. Install it to use Next.js configuration.');
    return [...react()];
  }
}
