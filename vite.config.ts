/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Frontend-only demo. No proxy, no backend, no remote assets.
export default defineConfig({
  // GitHub Pages serves the site under /<repo>/; the deploy workflow sets PAGES_BASE=/hnom/.
  // Local dev, preview, Vitest and Playwright keep the default '/'.
  base: process.env.PAGES_BASE ?? '/',
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
