import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    // The top-level index.html also loads these files directly from disk.
    modulePreload: false,
    cssCodeSplit: false,
    rolldownOptions: {
      output: {
        format: 'iife',
        entryFileNames: 'assets/surat.js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
})
