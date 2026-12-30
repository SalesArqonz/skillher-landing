import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base: the build works from a domain root or any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
