import js from '@eslint/js';
import type { Linter } from 'eslint';

export function base(): Linter.Config[] {
  return [
    js.configs.recommended,
    {
      rules: {
        'no-console': ['warn', { allow: ['warn', 'error'] }],
        'no-debugger': 'warn',
        'no-unused-vars': 'off', // Handled by TypeScript
      },
    },
    {
      ignores: [
        '**/node_modules/**',
        '**/dist/**',
        '**/build/**',
        '**/.next/**',
        '**/out/**',
        '**/.nuxt/**',
        '**/.output/**',
        '**/.cache/**',
        '**/.temp/**',
        '**/.tmp/**',
        '**/coverage/**',
      ],
    },
  ];
}
