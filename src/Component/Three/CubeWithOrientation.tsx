import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { valueAtom } from '../StateManager';
import { useAtom } from 'jotai';

interface GyroControlledModelProps {
    children?: React.ReactNode;
    damping?: number;
    initialPosition?: [number, number, number];
}

interface CalibrationOffsets {
    pitch: number;
    roll: number;
    yaw: number;
}

const GyroControlledModel: React.FC<GyroControlledModelProps> = ({
    children,
    damping = 0.15,
    initialPosition = [0, 0, 0]
}) => {
    const groupRef = useRef<THREE.Group>(null);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [showPermissionButton, setShowPermissionButton] = useState(false);
    const [isIOS, setIsIOS] = useState(false);
    const [offsets, setOffsets] = useState<CalibrationOffsets>({ pitch: 0, roll: 0, yaw: 0 });
    const [, setValue] = useAtom(valueAtom);
    // 保存当前传感器的原始读数，用于校准
    const currentSensorRef = useRef({ beta: 0, gamma: 0, alpha: 0 });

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
            // @ts-ignore - iOS特有API
            const response = await DeviceMotionEvent.requestPermission();
            if (response === 'granted') {
                setPermissionGranted(true);
                setShowPermissionButton(false);
            }
        } catch (err) {
            console.error('Permission error:', err);
        }
    };

    // 校准函数 - 将当前位置设为水平(0度)
    const calibrateToZero = () => {
        // 使用当前传感器读数作为偏移量
        // 这样当设备处于这个位置时，pitch将为0
        setOffsets({
            pitch: -currentSensorRef.current.beta, // 使beta读数在此位置为0
            roll: -currentSensorRef.current.gamma, // 使gamma读数在此位置为0
            yaw: 0 // 通常不需要校准yaw
        });
    };

    // 处理陀螺仪数据
    useEffect(() => {
        if (!permissionGranted || !groupRef.current) return;

        const handleOrientation = (e: DeviceOrientationEvent) => {
            if (!groupRef.current) return;

            // 存储当前传感器原始读数
            currentSensorRef.current = {
                beta: e.beta || 0,
                gamma: e.gamma || 0,
                alpha: e.alpha || 0
            };

            // 应用校准偏移（iOS通常需要额外-9度修正）
            const basePitchOffset = isIOS ? -9 : 0;
            const pitch = THREE.MathUtils.degToRad((e.beta || 0) + offsets.pitch + basePitchOffset);
            const yaw = THREE.MathUtils.degToRad(e.alpha || 0);
            const roll = -THREE.MathUtils.degToRad((e.gamma || 0) + offsets.roll);

            // 直接设置旋转（使用YXZ顺序避免万向锁）
            groupRef.current.rotation.set(pitch, yaw, roll, 'YXZ');

            // 更新显示值
            setValue({
                pitchValue: Math.floor(THREE.MathUtils.radToDeg(pitch) + 91),
                pitchLabel: 'Pitch',
                rollValue: Math.floor(THREE.MathUtils.radToDeg(yaw) - 300),
                rollLabell: 'Roll'
            });
            // 
            //
            //
        };

        window.addEventListener('deviceorientation', handleOrientation);
        return () => window.removeEventListener('deviceorientation', handleOrientation);
    }, [permissionGranted, offsets, isIOS]);

    // 动画循环（平滑过渡）
    useFrame(() => {
        if (!groupRef.current || !permissionGranted) return;

        // 使用线性插值实现平滑
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
            groupRef.current.rotation.x,
            groupRef.current.rotation.x,
            1 - damping
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
            groupRef.current.rotation.y,
            groupRef.current.rotation.y,
            1 - damping
        );
        groupRef.current.rotation.z = THREE.MathUtils.lerp(
            groupRef.current.rotation.z,
            groupRef.current.rotation.z,
            1 - damping
        );
    });

    // 权限提示
    if (showPermissionButton) {
        return (
            <Html center>
                <div style={{
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '10px',
                    textAlign: 'center',
                    maxWidth: '300px'
                }}>
                    <h3>需要陀螺仪权限</h3>
                    <p>此功能需要访问设备的方向传感器</p>
                    <button
                        onClick={requestPermission}
                        style={{
                            padding: '10px 20px',
                            background: '#4CAF50',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            margin: '10px'
                        }}
                    >
                        授权访问
                    </button>
                    <button
                        onClick={() => setPermissionGranted(false)}
                        style={{
                            padding: '10px 20px',
                            background: 'transparent',
                            color: 'white',
                            border: '1px solid white',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        暂不启用
                    </button>
                </div>
            </Html>
        );
    }

    // 浏览器不支持提示
    if (!window.DeviceOrientationEvent) {
        return (
            <Html center>
                <div style={{
                    background: 'rgba(255,0,0,0.2)',
                    color: 'red',
                    padding: '20px',
                    borderRadius: '10px',
                    border: '1px solid red'
                }}>
                    您的浏览器不支持陀螺仪API
                </div>
            </Html>
        );
    }

    // 主渲染
    return (
        <group ref={groupRef} position={initialPosition} onClick={calibrateToZero}>
            {children || (
                <>
                    <mesh>
                        <boxGeometry args={[1, 1, 1]} />
                        <meshStandardMaterial color="hotpink" />
                    </mesh>
                    <Html center>
                        <div style={{
                            position: 'absolute',
                            bottom: '20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '10px'
                        }}>
                            <button
                                onClick={calibrateToZero}
                                style={{
                                    padding: '8px 16px',
                                    background: 'rgba(0,0,0,0.7)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                将当前位置设为水平(0度)
                            </button>
                        </div>
                    </Html>
                </>
            )}
        </group>
    );
};

export default GyroControlledModel;