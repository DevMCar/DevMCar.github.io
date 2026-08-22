import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';

export default defineConfig({
  base: './',
  plugins: [motionCanvas()],
  build: {
    outDir: './pages/project',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: 'project.js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
