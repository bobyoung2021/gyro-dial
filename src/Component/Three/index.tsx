import { Canvas } from '@react-three/fiber'
import { Model } from './Model'
import { Environment, Line, OrbitControls, PerspectiveCamera } from '@react-three/drei/core'
import { useRef } from 'react'
import { Bloom, EffectComposer, Select } from '@react-three/postprocessing'
import hdrUrl from '../../assets/studio.hdr?url'
import { PerspectiveCamera as PerspectiveCameraType } from 'three'
import { OrbitControls as OrbitControlsType } from 'three-stdlib'

export const Three = () => {
    const cameraRef = useRef<PerspectiveCameraType>(null);
    const controlsRef = useRef<OrbitControlsType>(null);
    function handleOrientation() {
        if (cameraRef.current && controlsRef.current) {
            console.log('position', cameraRef.current.position);
            console.log('rotation', cameraRef.current.rotation);
            console.log('rotation', controlsRef.current.target);
        }
    }


    return (
        <Canvas onClick={handleOrientation}>
            <color attach="background" args={[0x111111]} />
            <ambientLight intensity={7} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
            <pointLight position={[2, 10, 0]} decay={0} intensity={.1} />
            <pointLight position={[0, 4, 0 - 2]} decay={0} intensity={.1} />
            {/* <spotLight position={[0, -4, -2]} decay={0} intensity={200} color={0xff00ff} /> */}
            <PerspectiveCamera
                makeDefault
                ref={cameraRef}
                position={[
                    -9.12,
                    11.39,
                    10.090
                ]}

                fov={22.62}
                near={0.1}
                far={1000}
            />
            <OrbitControls
                ref={controlsRef}
                target={[0, 0, 0]}
                camera={cameraRef.current || undefined}
                enabled={false}
            />
            <TaperedDashedLine />
            {/* <GyroControlledModel
                maxPitch={60}
                maxRoll={30}
                damping={0.1}
                // initialPosition={[0, 0, -2]}
            > */}
            <Model scale={1.4} />
            {/* </GyroControlledModel> */}
            {/* <Template /> */}
            <Environment
                background={false} // can be true, false or "only" (which only sets the background) (default: false)
                backgroundBlurriness={.1} // optional blur factor between 0 and 1 (default: 0, only works with three 0.146 and up)
                backgroundIntensity={1} // optional intensity factor (default: 1, only works with three 0.163 and up)
                backgroundRotation={[0, Math.PI / 4, 0]} // optional rotation (default: 0, only works with three 0.163 and up)
                environmentIntensity={.2} // optional intensity factor (default: 1, only works with three 0.163 and up)
                environmentRotation={[0, Math.PI / 2, 0]} // optional rotation (default: 0, only works with three 0.163 and up)
                files={hdrUrl}
            />
        </Canvas>
    )
}

function TaperedDashedLine() {
    // 定义直线的起点和终点 (竖线，Y轴方向)
    const points = [
        [1.2, -8.8, -1.2], // 起点 (x, y, z)
        [1.2, 2.8, -1.2]   // 终点 (x, y, z)
    ].flat()      // 将数组展平为一维数组

    // 创建透明度渐变 (两头不透明，中间透明)
    const opacities = []
    const segments = 10// 分段数
    for (let i = 0; i <= segments; i++) {
        const t = i / segments
        // 使用二次函数创建两头高中间低的透明度曲线
        const opacity = 1 - 4 * (t - 0.5) * (t - 0.5)
        opacities.push(opacity, opacity, opacity) // 每个顶点三个分量
    }

    return (

        <>
            <EffectComposer multisampling={8} autoClear={false}>
                <Bloom
                    intensity={0.1}    // 发光强度
                    luminanceThreshold={0} // 发光阈值
                    luminanceSmoothing={0.9} // 发光平滑度
                    height={300}    // 发光效果高度
                />
            </EffectComposer>

            <Select enabled>
                <Line
                    points={points}
                    color="white"
                    lineWidth={2}
                    dashed={true}
                    dashSize={0.5}
                    gapSize={0.3}
                />
            </Select>
        </>
    )
}

