import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Enables React automatic JSX runtime (you don’t need `import React` in every file)
export default defineConfig({
  plugins: [react()],
})
