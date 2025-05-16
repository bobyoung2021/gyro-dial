import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mkcert from "vite-plugin-mkcert";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    mkcert()
  ],
  server: {
    host: '0.0.0.0', // 允许局域网访问
    port: 5173,      // 可选：指定端口（默认是 5173）
    https: true,   // 需要开启https服务
  },
})
