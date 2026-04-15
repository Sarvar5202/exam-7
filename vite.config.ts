import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // TailwindCSS v4 через Vite плагин
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // алиас для удобного импорта
    },
  },
})
