import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import styles from './AmbientDepthField.module.css';

interface RayProps {
  paused: boolean;
}

function CrimsonRayField({ paused }: RayProps) {
  const groupRef = useRef<THREE.Group | null>(null);

  const particles = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  const rayPositions = useMemo(() => {
    const lineCount = 24;
    const arr = new Float32Array(lineCount * 6);
    for (let i = 0; i < lineCount; i += 1) {
      const angle = (i / lineCount) * Math.PI * 2;
      const r1 = 1.2;
      const r2 = 9.5;
      arr[i * 6] = Math.cos(angle) * r1;
      arr[i * 6 + 1] = Math.sin(angle) * r1;
      arr[i * 6 + 2] = -2.5;
      arr[i * 6 + 3] = Math.cos(angle) * r2;
      arr[i * 6 + 4] = Math.sin(angle) * r2;
      arr[i * 6 + 5] = 1.0;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (paused || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.z = t * 0.03;
    groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#FA5069"
          size={0.045}
          transparent
          opacity={0.42}
          sizeAttenuation
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[rayPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#E60023" transparent opacity={0.14} />
      </lineSegments>
    </group>
  );
}

interface AmbientDepthFieldProps {
  visible: boolean;
  paused?: boolean;
}

export default function AmbientDepthField({
  visible,
  paused = false,
}: AmbientDepthFieldProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (visible && rootRef.current) {
      gsap.to(rootRef.current, {
        opacity: 1,
        duration: 1.1,
        ease: 'power2.out',
      });
    }
  }, [visible]);

  return (
    <div ref={rootRef} className={styles.backdrop} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <CrimsonRayField paused={paused} />
      </Canvas>
    </div>
  );
}
