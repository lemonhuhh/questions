import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change 'romantic-website' to your actual GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/romantic-website/',
})
