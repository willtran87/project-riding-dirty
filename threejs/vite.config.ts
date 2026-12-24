import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  server: { port: 5178, strictPort: true },
  preview: { port: 5179 },
  build: { target: 'es2022', chunkSizeWarningLimit: 1400, assetsInlineLimit: 2048 },
  test: { testTimeout: 40000 },
});
