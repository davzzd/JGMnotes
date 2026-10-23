import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Transpile newer syntax so browsers a few years old (older macOS, older phones) can run the site.
    target: ['es2019', 'chrome87', 'safari14', 'firefox78', 'edge88'],
  },
})
