import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build'
    ? '/-Datheon_Full_Stack_Web_Development_Internship./device-city/'
    : '/',
  build: {
    outDir: '../device-city',
    emptyOutDir: true,
  },
}))
