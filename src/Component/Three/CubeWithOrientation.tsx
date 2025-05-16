import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface GyroControlledModelProps {
    children?: React.ReactNode;
    maxPitch?: number;   // 前后倾斜最大角度（度）
    maxRoll?: number;    // 左右倾斜最大角度（度）
    maxYaw?: number;     // 水平旋转最大角度（度）
    damping?: number;    // 阻尼系数（0.1~0.5）
    initialPosition?: [number, number, number];
}

const GyroControlledModel: React.FC<GyroControlledModelProps> = ({
    children,
    maxPitch = 45,
    maxRoll = 45,
    maxYaw = 90,
    damping = 0.15,
    initialPosition = [0, 0, 0]
}) => {
    const groupRef = useRef<THREE.Group>(null);
    const targetQuat = useRef(new THREE.Quaternion());
    const currentQuat = useRef(new THREE.Quaternion());
    const [permissionGranted, setPermissionGranted] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [isIOS, setIsIOS] = useState(false);
    const [showPermissionButton, setShowPermissionButton] = useState(false);

    // 检测设备和初始化
    useEffect(() => {
        // 检测iOS设备
        const ios = /iPad|iPhone|iPod/.test(navigator.userAgent);
        setIsIOS(ios);

        // 非iOS设备自动启用
        if (!ios) {
            setPermissionGranted(true);
            return;
        }

        // iOS需要检查是否已有权限
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
            setShowPermissionButton(true);
        } else {
            setPermissionGranted(true);
        }
    }, []);

    // 请求iOS权限
    const requestPermission = async () => {
        try {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            const response = await DeviceMotionEvent.requestPermission();
            if (response === 'granted') {
                setPermissionGranted(true);
                setShowPermissionButton(false);
            }
        } catch (err) {
            console.error('Permission error:', err);
        }
    };

    // 处理陀螺仪数据
    useEffect(() => {
        if (!permissionGranted) return;

        const handleOrientation = (e: DeviceOrientationEvent) => {
            if (!groupRef.current) return;

            // 1. 转换角度并限制范围（带平滑滤波）
            const smooth = (prev: number, curr: number) =>
                prev * 0.7 + curr * 0.3; // 低通滤波系数

            const pitch = THREE.MathUtils.clamp(
                smooth(
                    targetQuat.current.x,
                    THREE.MathUtils.degToRad(e.beta || 0)
                ),
                -THREE.MathUtils.degToRad(maxPitch),
                THREE.MathUtils.degToRad(maxPitch)
            );

            const yaw = THREE.MathUtils.clamp(
                smooth(
                    targetQuat.current.y,
                    THREE.MathUtils.degToRad(e.alpha || 0)
                ),
                -THREE.MathUtils.degToRad(maxYaw),
                THREE.MathUtils.degToRad(maxYaw)
            );

            const roll = THREE.MathUtils.clamp(
                smooth(
                    targetQuat.current.z,
                    -THREE.MathUtils.degToRad(e.gamma || 0)
                ),
                -THREE.MathUtils.degToRad(maxRoll),
                THREE.MathUtils.degToRad(maxRoll)
            );

            // 2. 转换为四元数（避免万向节死锁）
            const quatX = new THREE.Quaternion().setFromAxisAngle(
                new THREE.Vector3(1, 0, 0), pitch
            );
            const quatY = new THREE.Quaternion().setFromAxisAngle(
                new THREE.Vector3(0, 1, 0), yaw
            );
            const quatZ = new THREE.Quaternion().setFromAxisAngle(
                new THREE.Vector3(0, 0, 1), roll
            );

            // 3. 合并旋转（顺序：Y -> X -> Z）
            targetQuat.current
                .copy(quatY)
                .multiply(quatX)
                .multiply(quatZ);
        };

        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, [permissionGranted, maxPitch, maxRoll, maxYaw]);

    // 动画循环（平滑过渡）
    useFrame(() => {
        if (!groupRef.current || !permissionGranted) return;

        // 使用球面线性插值（Slerp）
        currentQuat.current.slerp(targetQuat.current, 1 - damping);
        groupRef.current.quaternion.copy(currentQuat.current);
    });

    // // 重置方向
    // const resetOrientation = () => {
    //     targetQuat.current.identity();
    //     currentQuat.current.identity();
    //     if (groupRef.current) {
    //         groupRef.current.quaternion.identity();
    //     }
    // };

    // 权限提示
    if (showPermissionButton) {
        return (
            <Html center>
                <div style={{
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '10px',
                    textAlign: 'center'
                }}>
                    <p>需要陀螺仪权限</p>
                    <button
                        onClick={requestPermission}
                        style={{
                            padding: '10px 20px',
                            background: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        授权访问陀螺仪
                    </button>
                </div>
            </Html>
        );
    }

    // 浏览器不支持提示
    if (!window.DeviceOrientationEvent) {
        return (
            <Html center>
                <div style={{ color: 'red' }}>您的浏览器不支持陀螺仪API</div>
            </Html>
        );
    }

    // 主渲染
    return (
        <group
            ref={groupRef}
            position={initialPosition}
            dispose={null}
        >
            {children || (
                <mesh>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="hotpink" />
                </mesh>
            )}
        </group>
    );
};

export default GyroControlledModel;