import type { Config } from 'tailwindcss';
import preset from './preset';

/**
 * Base Tailwind CSS configuration with preset applied
 */
const config: Partial<Config> = {
  presets: [preset],
  content: [],
  darkMode: 'class',
  plugins: [],
};

export default config;
export { preset };
