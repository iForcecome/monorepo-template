import type { Linter } from 'eslint';
import globals from 'globals';

export function react(): Linter.Config[] {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const reactPlugin = require('eslint-plugin-react');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const reactHooksPlugin = require('eslint-plugin-react-hooks');
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const reactRefreshPlugin = require('eslint-plugin-react-refresh');

    return [
      {
        files: ['**/*.{js,jsx,mjs,cjs,ts,tsx}'],
        languageOptions: {
          globals: {
            ...globals.browser,
          },
          parserOptions: {
            ecmaFeatures: {
              jsx: true,
            },
          },
        },
        plugins: {
          react: reactPlugin,
          'react-hooks': reactHooksPlugin,
          'react-refresh': reactRefreshPlugin,
        },
        rules: {
          ...reactPlugin.configs.recommended.rules,
          ...reactPlugin.configs['jsx-runtime'].rules,
          ...reactHooksPlugin.configs.recommended.rules,
          'react/react-in-jsx-scope': 'off',
          'react/prop-types': 'off',
          'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
        },
        settings: {
          react: {
            version: 'detect',
          },
        },
      },
    ];
  } catch {
    console.warn('React ESLint plugins not found. Install them to use React configuration.');
    return [];
  }
}
