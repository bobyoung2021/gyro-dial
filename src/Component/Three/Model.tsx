import { useGLTF } from '@react-three/drei'
import GlbSrc from '../../assets/plane.glb'

export const Model = (props: any) => {
    const { nodes, materials } = useGLTF(GlbSrc)
    return (
        <group {...props} dispose={null}>
            <mesh geometry={nodes.PUSHILIN_Plane_Circle000.geometry} material={materials.plane} />
            <mesh geometry={nodes.PUSHILIN_Plane_Circle001.geometry} material={materials.plane} position={[1.086, 0.229, -0.003]} />
        </group>
    )
}

useGLTF.preload(GlbSrc)
