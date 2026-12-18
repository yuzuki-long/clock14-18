import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// kokoro-js（onnxruntime）が top-level await を つかうため、ターゲットを es2022 に します
export default defineConfig({
  plugins: [react()],
  build: { target: 'es2022' },
  optimizeDeps: { esbuildOptions: { target: 'es2022' } },
})
