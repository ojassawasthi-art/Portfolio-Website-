import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Ensure style-reference attachments in public/assets/aistudio are never shipped in dist/
    {
      name: 'exclude-reference-attachments',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) return;
        const leaked = path.resolve(rootDir, 'dist/assets/aistudio');
        if (fs.existsSync(leaked)) {
          fs.rmSync(leaked, { recursive: true, force: true });
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': rootDir,
    },
  },
  build: {
    sourcemap: false,
    minify: 'oxc',
    rolldownOptions: {
      output: {
        minify: {
          compress: {
            dropConsole: true,
            dropDebugger: true,
          },
        },
      },
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
