import { defineReactConfig } from '@repo/vite-config/react';
import react from '@vitejs/plugin-react-swc';

// https://vite.dev/config/
export default defineReactConfig({
  plugins: [react()],
});
