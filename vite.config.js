import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
  VITE_REPO_NAME must match your GitHub repository name exactly,
  e.g. VITE_REPO_NAME=weather-dashboard → base becomes /weather-dashboard/
  Set this in .env locally and as a GitHub Actions secret for CI.
  If unset, falls back to root '/' (safe for custom domains).
*/
const base = process.env.NODE_ENV === 'production' && process.env.VITE_REPO_NAME
  ? `/${process.env.VITE_REPO_NAME}/`
  : '/'

export default defineConfig({
  plugins: [react()],
  base,
})