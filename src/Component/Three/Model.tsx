import { useGLTF } from '@react-three/drei'
import GlbSrc from '../../assets/zi.glb'
import GyroControlledModel from './CubeWithOrientation'
import { Car } from './Zi1'
import { Object3D } from 'three'

interface GLTFResult {
    nodes: {
        [key: string]: Object3D & {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            geometry: any
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            material: any
        }
    }
    materials: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        [key: string]: any
    }
}

export const Model = (props: Record<string, unknown>) => {
    const { nodes, materials } = useGLTF(GlbSrc) as unknown as GLTFResult
    return (
        <group {...props} dispose={null}>
            <mesh geometry={nodes.platform_轮胎001.geometry} material={materials['Car rubber wheel.002']} position={[0, -1, 0]} scale={[2.265, 1, 2.265]}>
                <mesh geometry={nodes.轮胎.geometry} material={materials['Car rubber wheel.001']} />
            </mesh>
            {/* <mesh geometry={nodes.Circle002.geometry} material={nodes.Circle001.material} position={[0, -0.341, 0]} rotation={[Math.PI / 2, 0, 0]} scale={3.962} /> */}
            {/* <mesh geometry={nodes.Circle001.geometry} material={nodes.Circle001.material} position={[0, -0.341, 0]} rotation={[Math.PI / 2, 0, -Math.PI / 2]} scale={3.962} /> */}
            <GyroControlledModel>
                {/* car */}
                <group
                    rotation={[Math.PI / 2, Math.PI / 2, 0]}
                >
                    <Car />
                    {/* platform  */}
                    <group >
                        <mesh geometry={nodes.carShadow.geometry} material={materials.carShadow} position={[0, 0.02, 0]} scale={[.9, 0, 0.85]} rotation={[0, Math.PI, 0]} />
                        {/* <mesh geometry={nodes.carShadow.geometry} material={materials.carShadow} position={[0, 0.02, 0]} scale={[.85, 0, 0.8]} /> */}
                        <mesh geometry={nodes.platform_bar_orange.geometry} material={materials.emission_blue} position={[0, -0.341, 0]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[0.059, 7, 0.059]} />
                        <mesh geometry={nodes.platform_bar_blue.geometry} material={materials.emission_red} position={[0, -0.341, 0]} rotation={[Math.PI, 0, Math.PI / 2]} scale={[0.059, 7, 0.059]} />
                        <mesh geometry={nodes.platform_内胎.geometry} material={materials['Material.006']} position={[0, -1, 0]} scale={[2.265, 1, 2.265]} >
                        </mesh >
                        <mesh geometry={nodes.zipLine.geometry} material={materials['Material.001']} />
                    </group>
                </group>

            </GyroControlledModel>
        </group>
    )
}


useGLTF.preload(GlbSrc)

