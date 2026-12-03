import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // Phải đứng trước react(). Đọc cấu hình từ tsr.config.json,
    // tự sinh src/routeTree.gen.ts từ cây thư mục src/routes
    tanstackRouter({ autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: 5173,
    // Gọi /api/* sẽ được chuyển sang backend Spring Boot
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
  },
})
