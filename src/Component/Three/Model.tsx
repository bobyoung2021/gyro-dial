import { useGLTF } from '@react-three/drei'
import GlbSrc from '../../assets/zi.glb'
import GyroControlledModel from './CubeWithOrientation'

export const Model = (props: any) => {
    const { nodes, materials } = useGLTF(GlbSrc)
    return (
        <group {...props} dispose={null}>

            <GyroControlledModel
                maxPitch={60}
                maxRoll={30}
                damping={0.1}
            // initialPosition={[0, 0, -2]}
            >
                {/* platform  */}
                <group>
                    <mesh geometry={nodes.platform_bar_orange.geometry} material={materials.emission_blue} position={[0, -0.341, 0]} rotation={[-Math.PI / 2, Math.PI / 2, 0]} scale={[0.059, 5.566, 0.059]} />
                    <mesh geometry={nodes.platform_bar_blue.geometry} material={materials.emission_red} position={[0, -0.341, 0]} rotation={[Math.PI, 0, Math.PI / 2]} scale={[0.059, 5.566, 0.059]} />
                    <mesh geometry={nodes.platform_内胎.geometry} material={materials['Material.002']} position={[0, -1, 0]} scale={[2.265, 1, 2.265]}>
                        <mesh geometry={nodes.Cylinder003.geometry} material={materials['Material.001']} />
                    </mesh>
                </group>
                {/* car */}
                <group rotation={[-Math.PI / 2, 0, 0]}>
                    <group rotation={[Math.PI / 2, 0, 0]} scale={0.001 * .65}>
                        <group position={[-194.385, 827.174, 847.268]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Blinkers_left_gt1_headlights_3_0.geometry} material={materials.gt1_headlights_3} position={[118.44, -59.152, 1268.535]} />
                        </group>
                        <group position={[-194.385, 827.174, -847.268]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Blinkers_Right_gt1_headlights_3_0.geometry} material={materials.gt1_headlights_3} position={[118.44, -59.152, 94.938]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Body_Body_Cosmos85_0.geometry} material={materials.Body_Cosmos85} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Bottom_gt1_Bottom_0.geometry} material={materials.gt1_Bottom} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Bumper_Front_Body_Cosmos85_0.geometry} material={materials.Body_Cosmos85} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Bumper_rear_Body_Cosmos85_0.geometry} material={materials.Body_Cosmos85} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Engine_gt1_Bottom_0.geometry} material={materials.gt1_Bottom} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Glass_GT1_Glass_Clean_0.geometry} material={materials.GT1_Glass_Clean} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[508.06, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Headlight_glass_gt1_headlights_3_0.geometry} material={materials.gt1_headlights_3} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Hood_Body_Cosmos85_0.geometry} material={materials.Body_Cosmos85} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Reverselight_glass_gt1_headlights_3_0.geometry} material={materials.gt1_headlights_3} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-118.336, 1091.45, 0]} rotation={[-Math.PI, 0, -Math.PI]} scale={[1.434, 1.434, 1.444]}>
                            <mesh geometry={nodes.Stoplight_glass_gt1_headlights_3_0.geometry} material={materials.gt1_headlights_3} position={[608.257, -243.433, 681.737]} />
                        </group>
                        <group position={[-170.939, 874.845, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                            <mesh geometry={nodes.Suspension_Front_gt1_Bottom_0.geometry} material={materials.gt1_Bottom} position={[-26.808, 46.46, 583.633]} />
                        </group>
                        <group position={[-170.939, 874.845, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                            <mesh geometry={nodes.Suspension_Rear_gt1_Bottom_0.geometry} material={materials.gt1_Bottom} position={[-26.808, 46.46, 583.633]} />
                        </group>
                        <group position={[-1804.508, 340.345, 821.828]} rotation={[0, 0, -Math.PI / 2]} scale={[66.138, 66.138, 49.059]}>
                            <group position={[0, 0, -2.604]}>
                                <mesh geometry={nodes.Wheel_FL_Rim_USAStamp_0.geometry} material={materials.Rim_USAStamp} />
                                <mesh geometry={nodes.Wheel_FL_wp_tire_01_dif_0.geometry} material={materials.wp_tire_01_dif} />
                            </group>
                        </group>
                        <group position={[-1804.508, 340.345, -827.419]} rotation={[-Math.PI, 0, -Math.PI / 2]} scale={[66.138, 66.138, 49.059]}>
                            <group position={[0, 0, -2.604]}>
                                <mesh geometry={nodes.Wheel_FR_Rim_USAStamp_0.geometry} material={materials.Rim_USAStamp} />
                                <mesh geometry={nodes.Wheel_FR_wp_tire_01_dif_0.geometry} material={materials.wp_tire_01_dif} />
                            </group>
                        </group>
                        <group position={[1104.301, 340.345, 821.828]} rotation={[0, 0, -Math.PI / 2]} scale={[66.138, 66.138, 49.059]}>
                            <group position={[0, 0, -2.604]}>
                                <mesh geometry={nodes.Wheel_RL_Rim_USAStamp_0.geometry} material={materials.Rim_USAStamp} />
                                <mesh geometry={nodes.Wheel_RL_wp_tire_01_dif_0.geometry} material={materials.wp_tire_01_dif} />
                            </group>
                        </group>
                        <group position={[1104.301, 340.345, -827.419]} rotation={[-Math.PI, 0, -Math.PI / 2]} scale={[66.138, 66.138, 49.059]}>
                            <group position={[0, 0, -2.604]}>
                                <mesh geometry={nodes.Wheel_RR_Rim_USAStamp_0.geometry} material={materials.Rim_USAStamp} />
                                <mesh geometry={nodes.Wheel_RR_wp_tire_01_dif_0.geometry} material={materials.wp_tire_01_dif} />
                            </group>
                        </group>
                        <mesh geometry={nodes.Seats001_gt1_interior_dif_0.geometry} material={materials.gt1_interior_dif} position={[-776.681, 1126.802, 404.73]} rotation={[-Math.PI / 2, 0, 0]} />
                        <mesh geometry={nodes.Steeringwheel_gt1_interior_dif_0.geometry} material={materials.gt1_interior_dif} position={[-1147.474, 1145.538, 396.986]} rotation={[Math.PI / 2, -1.222, Math.PI / 2]} scale={32.152} />
                    </group>
                </group>
            </GyroControlledModel>
            <mesh geometry={nodes.platform_轮胎001.geometry} material={materials['Car rubber wheel.002']} position={[0, -1, 0]} scale={[2.265, 1, 2.265]}>
                <mesh geometry={nodes.轮胎.geometry} material={materials['Car rubber wheel.001']} />
            </mesh>
        </group>
    )
}


useGLTF.preload(GlbSrc)
