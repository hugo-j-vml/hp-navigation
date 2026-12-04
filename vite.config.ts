import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// On GitHub Pages the site lives under /hp-navigation/, so asset paths need
// that prefix. Locally (npm run dev) it stays at the root.
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/hp-navigation/' : '/',
  plugins: [react()],
})
