import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
const root = dirname(fileURLToPath(import.meta.url));
const pages = ['spicefire', 'lumiere', 'aurum', 'sunsetstay', 'brewco', 'framestudio', 'threadhouse', 'buildmart', 'volthub'];
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: { main: resolve(root, 'index.html'), ...Object.fromEntries(pages.map((p) => [p, resolve(root, p, 'index.html')])) },
    },
  },
});
