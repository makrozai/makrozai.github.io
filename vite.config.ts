import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// Vitest-only config. The site itself builds with astro.config.mjs.
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
