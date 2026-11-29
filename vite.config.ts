import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this project beneath /ai-travel-planner-gfg/.
  // Local builds and dev server stay at / unless the deploy workflow sets this.
  base: process.env.PAGES_BASE_PATH ?? '/',
  plugins: [react()],
})
