import type { Linter } from 'eslint';
import globals from 'globals';

export function vue(): Linter.Config[] {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const vuePlugin = require('eslint-plugin-vue');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const vueParser = require('vue-eslint-parser');

    return [
      ...vuePlugin.configs['flat/recommended'],
      {
        files: ['**/*.vue'],
        languageOptions: {
          globals: {
            ...globals.browser,
          },
          parser: vueParser,
          parserOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
          },
        },
        rules: {
          'vue/multi-word-component-names': 'off',
          'vue/require-default-prop': 'off',
        },
      },
    ];
  } catch {
    console.warn('Vue ESLint plugins not found. Install them to use Vue configuration.');
    return [];
  }
}
