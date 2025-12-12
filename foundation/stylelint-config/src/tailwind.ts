import type { Config } from 'stylelint';
import base from './base';

/**
 * Stylelint configuration for Tailwind CSS projects
 */
const config: Config = {
  ...base,
  rules: {
    ...base.rules,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'layer', 'config', 'variants', 'responsive', 'screen'],
      },
    ],
    'function-no-unknown': [
      true,
      {
        ignoreFunctions: ['theme', 'screen'],
      },
    ],
  },
};

export default config;
