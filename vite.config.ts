import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://zilxnjzrwadjshsacjaq.supabase.co/functions/v1',
        changeOrigin: true,
      },
    },
  },
})
