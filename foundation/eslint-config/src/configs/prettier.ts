import type { Linter } from 'eslint';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

export function prettier(): Linter.Config[] {
  return [
    prettierConfig,
    {
      plugins: {
        prettier: prettierPlugin,
      },
      rules: {
        'prettier/prettier': [
          'warn',
          {
            endOfLine: 'auto',
          },
        ],
      },
    },
  ];
}
