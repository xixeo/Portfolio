import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/** ✏️ SVG 아이콘 로더 추가  */
import svgLoader from 'vite-svg-loader'

/**
 * ============================================================================================================================================================
 * 👉 vite config
 * -> https://vitejs.dev/config
 * ============================================================================================================================================================
 */
export default defineConfig({
  plugins: [vue(), svgLoader()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: true
  }
})
