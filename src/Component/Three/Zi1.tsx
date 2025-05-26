import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import GlbSrc from '../../assets/van.glb'

export const Car = () => {
  const gltf = useLoader(GLTFLoader, GlbSrc)
  return <primitive object={gltf.scene} />
}
