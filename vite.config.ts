import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  // Windows 7 machines stop at Chrome 109.
  build: { target: ['chrome109', 'safari15.4', 'firefox115'] },
  test: { include: ['src/**/*.test.ts'] },
})
