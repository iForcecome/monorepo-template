import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  clean: true,
  declaration: true,
  entries: ['src/index', 'src/react', 'src/vue'],
  rollup: {
    emitCJS: false,
  },
  externals: ['vite', '@vitejs/plugin-react', '@vitejs/plugin-vue'],
});
