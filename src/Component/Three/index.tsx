import { Canvas } from '@react-three/fiber'
import { Model } from './Model'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei/core'
import { useRef } from 'react'
import { Color } from 'three'

export const Three = () => {
    const cameraRef = useRef(null);
    const controlsRef = useRef(null);

    function handleOrientation() {
        console.log('position', cameraRef.current.position);
        console.log('rotation', cameraRef.current.rotation);
        console.log('rotation', controlsRef.current.target);

    }


    return (
        <Canvas onClick={handleOrientation}>
            <color attach="background" args={[0x000000]} />
            <ambientLight intensity={Math.PI / 2} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
            <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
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
                camera={cameraRef.current}
            />
            {/* <GyroControlledModel
                maxPitch={60}
                maxRoll={30}
                damping={0.1}
                // initialPosition={[0, 0, -2]}
            > */}
            <Model />
            {/* </GyroControlledModel> */}
            {/* <Template /> */}
        </Canvas>
    )
}
