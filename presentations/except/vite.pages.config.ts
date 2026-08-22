import {resolve} from 'node:path';
import {defineConfig} from 'vite';

export default defineConfig({
  root: resolve(__dirname, 'pages'),
  base: './',
  publicDir: resolve(__dirname, 'pages/project'),
  build: {
    outDir: resolve(__dirname, '../../docs/presentations/except'),
    emptyOutDir: true,
  },
});
