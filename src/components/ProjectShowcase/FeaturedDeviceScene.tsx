import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function DeviceMesh() {
  const groupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.65) * 0.28;
      groupRef.current.rotation.x = Math.cos(t * 0.45) * 0.08 + 0.12;
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.85;
      coreRef.current.rotation.x = t * 0.55;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 4]} intensity={1.6} color="#FA5069" />
      <directionalLight position={[-3, -2, 3]} intensity={1.1} color="#E60023" />

      {/* Concentric Crimson Orbit Rings */}
      <mesh rotation={[Math.PI * 0.42, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.015, 16, 72]} />
        <meshBasicMaterial color="#E60023" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI * 0.35, -0.3, 0]}>
        <torusGeometry args={[1.95, 0.012, 16, 72]} />
        <meshBasicMaterial color="#FA5069" transparent opacity={0.3} />
      </mesh>

      {/* Tilted 3D Device Frame */}
      <group ref={groupRef}>
        <mesh>
          <boxGeometry args={[1.42, 2.55, 0.14]} />
          <meshStandardMaterial color="#181014" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[1.26, 2.34]} />
          <meshStandardMaterial color="#0D0D11" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh ref={coreRef} position={[0, 0.15, 0.32]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#FA5069"
            emissive="#E60023"
            emissiveIntensity={0.65}
            wireframe
          />
        </mesh>
      </group>
    </group>
  );
}

export default function FeaturedDeviceScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
    >
      <DeviceMesh />
    </Canvas>
  );
}
