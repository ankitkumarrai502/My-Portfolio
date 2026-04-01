import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Box, Torus, Environment, Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function AvatarModel() {
    const bodyRef = useRef<THREE.Mesh>(null);
    const leftArmRef = useRef<THREE.Mesh>(null);
    const rightArmRef = useRef<THREE.Mesh>(null);
    const capeRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const time = state.clock.elapsedTime;
        if (bodyRef.current) {
            // Gentle floating motion
            bodyRef.current.position.y = Math.sin(time * 0.5) * 0.2;
        }
        if (leftArmRef.current && rightArmRef.current) {
            // Flying arm animation - forward thrust
            leftArmRef.current.rotation.x = Math.sin(time * 2) * 0.1 - 0.3;
            rightArmRef.current.rotation.x = Math.sin(time * 2 + Math.PI) * 0.1 - 0.3;
        }
        if (capeRef.current) {
            // Cape wave
            capeRef.current.rotation.z = Math.sin(time * 1.5) * 0.1;
        }
    });

    return (
        <>
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
                {/* Head - superhero helmet style */}
                <Sphere args={[0.8, 32, 32]} position={[0, 2.2, 0]}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#00d9ff"
                        emissiveIntensity={0.3}
                        roughness={0.2}
                        metalness={0.9}
                    />
                </Sphere>

                {/* Body - superhero torso */}
                <Box args={[1.2, 1.8, 0.6]} position={[0, 0.5, 0]} ref={bodyRef}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#9d00ff"
                        emissiveIntensity={0.2}
                        roughness={0.3}
                        metalness={0.7}
                    />
                </Box>

                {/* Left arm - extended forward */}
                <Box args={[0.3, 1.2, 0.3]} position={[-0.8, 0.8, 0.5]} rotation={[-0.3, 0, 0]} ref={leftArmRef}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#00d9ff"
                        emissiveIntensity={0.2}
                    />
                </Box>

                {/* Right arm - extended forward */}
                <Box args={[0.3, 1.2, 0.3]} position={[0.8, 0.8, 0.5]} rotation={[-0.3, 0, 0]} ref={rightArmRef}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#00d9ff"
                        emissiveIntensity={0.2}
                    />
                </Box>

                {/* Legs - streamlined */}
                <Box args={[0.4, 1.5, 0.4]} position={[-0.4, -0.9, 0]}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#9d00ff"
                        emissiveIntensity={0.1}
                    />
                </Box>
                <Box args={[0.4, 1.5, 0.4]} position={[0.4, -0.9, 0]}>
                    <meshStandardMaterial
                        color="#1a1a1a"
                        emissive="#9d00ff"
                        emissiveIntensity={0.1}
                    />
                </Box>

                {/* Cape - flowing behind */}
                <Box args={[1.5, 1.8, 0.1]} position={[0, 0.5, -0.4]} ref={capeRef}>
                    <meshStandardMaterial
                        color="#9d00ff"
                        emissive="#9d00ff"
                        emissiveIntensity={0.4}
                        roughness={0.5}
                        transparent
                        opacity={0.8}
                    />
                </Box>

                {/* Energy trail particles */}
                {[...Array(5)].map((_, i) => (
                    <Sphere key={i} args={[0.1, 8, 8]} position={[0, -1.5 - i * 0.5, 0.5]}>
                        <meshStandardMaterial
                            color="#00d9ff"
                            emissive="#00d9ff"
                            emissiveIntensity={0.8}
                            transparent
                            opacity={0.6 - i * 0.1}
                        />
                    </Sphere>
                ))}

                {/* Glowing aura */}
                <Sphere args={[2.5, 16, 16]} position={[0, 0.5, 0]}>
                    <meshStandardMaterial
                        color="#00d9ff"
                        emissive="#00d9ff"
                        emissiveIntensity={0.1}
                        transparent
                        opacity={0.05}
                        wireframe
                    />
                </Sphere>
            </Float>

            {/* Dynamic lighting */}
            <ambientLight intensity={0.6} />
            <pointLight position={[3, 3, 3]} intensity={1.2} color="#00d9ff" />
            <pointLight position={[-3, -3, -3]} intensity={0.8} color="#9d00ff" />
            <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
        </>
    );
}

const Avatar3D = () => {
    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <AvatarModel />
            <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
            />
            <Environment preset="city" />
        </Canvas>
    );
};

export default Avatar3D;