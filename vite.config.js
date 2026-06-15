import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set this to GitHub repo name: /github-repo-name/
const REPO_NAME = '/weather-dashboard/'

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? REPO_NAME : '/',
})
