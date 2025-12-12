import type { Linter } from 'eslint';
import { base, typescript, prettier, react, vue, next, nest } from './configs';

export type DefineConfigOptions = {
  react?: boolean;
  vue?: boolean;
  next?: boolean;
  nest?: boolean;
};

/**
 * Define ESLint configuration with optional framework-specific rules
 * @param options Configuration options
 * @param customConfigs Additional custom configurations
 * @returns ESLint flat config array
 */
export function defineConfig(
  options: DefineConfigOptions = {},
  ...customConfigs: Linter.Config[]
): Linter.Config[] {
  const configs: Linter.Config[] = [];

  // Always include base configs
  configs.push(...base());
  configs.push(...typescript());
  configs.push(...prettier());

  // Add framework-specific configs
  if (options.next) {
    configs.push(...next());
  } else if (options.react) {
    configs.push(...react());
  } else if (options.vue) {
    configs.push(...vue());
  } else if (options.nest) {
    configs.push(...nest());
  }

  // Add custom configs
  configs.push(...customConfigs);

  return configs;
}

// Export individual configs for advanced usage
export { base, typescript, prettier, react, vue, next, nest };
