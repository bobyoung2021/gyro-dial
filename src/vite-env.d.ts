/// <reference types="vite/client" />
// src/vite-env.d.ts
/// <reference types="vite/client" />

declare module '*.glb' {
    const src: string
    export default src
}

declare module '*.gltf' {
    const src: string
    export default src
}

// 如果使用其他3D格式，也一并声明
declare module '*.fbx' {
    const src: string
    export default src
  }