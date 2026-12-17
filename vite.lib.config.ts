import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    assetsDir: '',
    lib: {
      entry: fileURLToPath(new URL('./src/library.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'kartridzh',
    },
    rolldownOptions: {
      external: [/^react(?:-dom)?(?:\/|$)/, /^@mantine\//],
    },
  },
});
