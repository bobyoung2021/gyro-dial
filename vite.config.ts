import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mkcert from "vite-plugin-mkcert";
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    mkcert()
  ],
  server: {
    host: '0.0.0.0', // 允许局域网访问
    port: 5173,      // 可选：指定端口（默认是 5173）
    https: {
      key: './localhost-key.pem',
      cert: './localhost.pem'
    },   // 需要开启https服务
  },
  // 配置路径别名
  resolve: {
    alias: [
      /** 设置 `@` 指向 `src` 目录 */
      { find: '@', replacement: resolve(__dirname, 'src') },
      /** 设置 `#` 指向 `types` 目录 */
      { find: '#', replacement: resolve(__dirname, 'types') },
    ],
  },
  // 添加支持的3D格式
  assetsInclude: ['**/*.glb', '**/*.gltf', "**/*.hdr"], 
})