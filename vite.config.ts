/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { scopedCss, scopedJsx } from './scripts/vite-scoped-styles.ts';

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ mode }) => ({
  plugins: [scopedJsx(), react()],
  css: { postcss: { plugins: [scopedCss()] } },
  resolve: {
    alias: {
      // Production never imports the mock repositories.
      '@providers': fromRoot(mode === 'production' ? './src/app/providers.prod.ts' : './src/app/providers.ts'),
      '@core': fromRoot('./src/app/core'),
      '@shared': fromRoot('./src/app/shared'),
      '@modules': fromRoot('./src/app/modules'),
      '@env': fromRoot('./src/environments'),
    },
  },
  // The default minifier rewrites gradients (drops `0deg`); esbuild leaves them as authored.
  build: { cssMinify: 'esbuild' },
  test: { environment: 'jsdom' },
}));
