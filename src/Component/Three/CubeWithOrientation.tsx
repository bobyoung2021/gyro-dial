import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

export interface CubeWithOrientationProps {
    children?: ReactNode;  // 接收任意React子元素
}

export const CubeWithOrientation: React.FC<CubeWithOrientationProps> = ({ children }) => {
    const groupRef = useRef<THREE.Group>(null);  // 改用Group来包裹子元素
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [isIOS, setIsIOS] = useState(false);
    const orientation = useRef({
        alpha: 0,
        beta: 0,
        gamma: 0,
        isSupported: true,
    });

    // 检测iOS设备
    useEffect(() => {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        setIsIOS(isIOS);

        if (!isIOS) {
            setPermissionGranted(true);
        }
    }, []);

    // 请求权限
    const requestPermission = async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
            try {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const response = await (DeviceMotionEvent as any).requestPermission();
                if (response === 'granted') {
                    setPermissionGranted(true);
                    startListening();
                }
            } catch (err) {
                console.error('权限请求失败:', err);
                orientation.current.isSupported = false;
            }
        }
    };

    // 开始监听陀螺仪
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

    // 初始化监听
    useEffect(() => {
        if (permissionGranted && !isIOS) {
            const cleanup = startListening();
            return cleanup;
        }
    }, [permissionGranted, isIOS]);

    // 动画循环
    useFrame(() => {
        if (groupRef.current && orientation.current.isSupported && permissionGranted) {
            groupRef.current.rotation.set(
                orientation.current.beta,
                orientation.current.alpha,
                -orientation.current.gamma
            );
        }
    });

    if (!orientation.current.isSupported) {
        return <Html center><div style={{ color: 'red' }}>你的浏览器不支持陀螺仪</div></Html>;
    }

    if (isIOS && !permissionGranted) {
        return (
            <Html center>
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
        <group ref={groupRef}>
            {children ? children : (
                <mesh>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="hotpink" />
                </mesh>
            )}
        </group>
    );
};

