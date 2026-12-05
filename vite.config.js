import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/RICKS-Capstone-Project/',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/.vs/**']
    }
  }
})