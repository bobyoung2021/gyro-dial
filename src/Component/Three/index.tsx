import { Canvas } from '@react-three/fiber'
import GyroControlledModel from './CubeWithOrientation'
import { Model } from './Model'

export const Three = () => {
    return (
        <Canvas>
            <ambientLight intensity={Math.PI / 2} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
            <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
            <GyroControlledModel
                maxPitch={60}
                maxRoll={30}
                damping={0.1}
                initialPosition={[0, 0, -2]}
            >
                <Model rotation={[-Math.PI / 12, -Math.PI / 2, 0]} />
            </GyroControlledModel>
        </Canvas>
    )
}









