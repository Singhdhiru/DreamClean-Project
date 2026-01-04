import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
   base: '/admin/',
   plugins: [react(), tailwindcss()],
   resolve: {
      alias: {
         '@': path.resolve(__dirname, './src'),
      },
   },
   server: {
      host: true,
      port: 5174,
      hmr: {
         overlay: true
      },
      proxy: {
         '/api': 'http://localhost:4000',
         '/test': 'http://localhost:4000',
      },
   },
   optimizeDeps: {
      exclude: ['lucide-react'],
   },
   test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './vitest.setup.js',
   },
})
