import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite 설정: React + TailwindCSS v4 플러그인
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
