import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Deploy target: https://aneesh.codes/
export default defineConfig({
  plugins: [react()],
  base: '/'
})

