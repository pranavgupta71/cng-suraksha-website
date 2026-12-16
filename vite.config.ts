import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { BASE_PATH } from './src/content/site'

export default defineConfig({
  base: `${BASE_PATH}/`,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // prerender.mjs reads the manifest to preload each route's chunk, then deletes it.
    manifest: true,
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
