import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'

export default defineConfig({
  base: '/vue-app',
  plugins: [
    vue(),
    qiankun('vue-app', {
      useDevMode: true
    })
  ],
  server: {
    port: 5000,
    cors: true,
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  }
})
