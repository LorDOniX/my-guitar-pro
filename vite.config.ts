import { defineConfig } from 'vite';
import { alphaTab } from '@coderline/alphatab-vite';

export default defineConfig({
  // relativni cesty - build funguje v libovolne slozce (https://app.makuderovi.cz/my-guitar-pro/, npm run upload)
  base: './',
  plugins: [alphaTab()],
  build: { chunkSizeWarningLimit: 1600 },
});
