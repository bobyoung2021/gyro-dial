import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import src from '@/assets/plane.glb'


export const Model = () => {
    const gltf = useLoader(GLTFLoader, src)
    return <primitive object={gltf.scene} />
    return (
        <mesh >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" />
        </mesh>
    )
}