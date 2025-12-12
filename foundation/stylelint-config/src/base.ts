import type { Config } from 'stylelint';

/**
 * Base Stylelint configuration
 */
const config: Config = {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-recess-order',
    'stylelint-prettier/recommended',
  ],
  rules: {
    'selector-class-pattern': null,
    'no-descending-specificity': null,
    'custom-property-pattern': null,
    'selector-id-pattern': null,
  },
};

export default config;
