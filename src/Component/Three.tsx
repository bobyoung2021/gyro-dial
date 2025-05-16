import React, { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'

import * as THREE from 'three'


export const Three = () => {
    return (
        <Canvas>
            <ambientLight intensity={Math.PI / 2} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
            <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
            <CubeWithOrientation />
            <CubeWithOrientation />
        </Canvas>
    )
}


const CubeWithOrientation = () => {
    const cubeRef = useRef<THREE.Mesh>(null);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [isIOS, setIsIOS] = useState(false);
    const orientation = useRef({
        alpha: 0,
        beta: 0,
        gamma: 0,
        isSupported: true,
    });

    // Detect iOS device
    useEffect(() => {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        setIsIOS(isIOS);

        // For non-iOS devices or if permission is already granted (like in desktop browsers)
        if (!isIOS) {
            setPermissionGranted(true);
        }
    }, []);

    // Request permission for iOS
    const requestPermission = async () => {
        if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
            try {
                const response = await (DeviceMotionEvent as any).requestPermission();
                if (response === 'granted') {
                    setPermissionGranted(true);
                    startListening();
                }
            } catch (err) {
                console.error('Permission request failed:', err);
                orientation.current.isSupported = false;
            }
        }
    };

    // Start listening to device orientation
    const startListening = () => {
        if (window.DeviceOrientationEvent) {
            const handler = (event: DeviceOrientationEvent) => {
                orientation.current = {
                    alpha: event.alpha !== null ? THREE.MathUtils.degToRad(event.alpha) : 0,
                    beta: event.beta !== null ? THREE.MathUtils.degToRad(event.beta) : 0,
                    gamma: event.gamma !== null ? THREE.MathUtils.degToRad(event.gamma) : 0,
                    isSupported: true,
                };
            };

            window.addEventListener('deviceorientation', handler);
            return () => window.removeEventListener('deviceorientation', handler);
        } else {
            orientation.current.isSupported = false;
        }
    };

    // Initialize listener if permission is already granted (non-iOS)
    useEffect(() => {
        if (permissionGranted && !isIOS) {
            const cleanup = startListening();
            return cleanup;
        }
    }, [permissionGranted, isIOS]);

    // Animation loop
    useFrame(() => {
        if (cubeRef.current && orientation.current.isSupported && permissionGranted) {
            cubeRef.current.rotation.set(
                orientation.current.beta,   // X axis rotation (front/back tilt)
                orientation.current.alpha,  // Y axis rotation (horizontal rotation)
                -orientation.current.gamma  // Z axis rotation (left/right tilt, inverted)
            );
        }
    });

    if (!orientation.current.isSupported) {
        return <Html center><div style={{ color: 'red' }}>你的浏览器不支持陀螺仪</div></Html>;
    }

    if (isIOS && !permissionGranted) {
        return (
            <Html position={[-3, 0, 0]} center>
                <div style={{ color: 'red' }}>请在iOS设备上允许陀螺仪</div>
                <button
                    onClick={requestPermission}
                    style={{
                        padding: '12px 24px',
                        background: 'white',
                        color: 'black',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    点击启用陀螺仪
                </button>
            </Html>
        );
    }

    return (
        <mesh ref={cubeRef}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="hotpink" />
        </mesh>
    );
};

export default CubeWithOrientation;



