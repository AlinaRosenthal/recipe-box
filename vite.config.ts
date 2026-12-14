import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/recipe-box/' : '/',
  plugins: [
    react(),
    {
      name: 'copy-404',
      async closeBundle() {
        const src = resolve('dist', 'index.html');
        const dst = resolve('dist', '404.html');
        try {
          copyFileSync(src, dst);
        } catch (e) {
          const err = e instanceof Error ? e : new Error(String(e));
          throw new Error(
            `Failed to create 404.html (SPA fallback): ${err.message}`
          );
        }
      },
    },
  ],
  server: {
    port: 5173,
  },
}));
