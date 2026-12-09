import { useCallback } from 'react';
import * as THREE from 'three';
import ThreeCanvas from './ThreeCanvas';
import ambientVert from '../shaders/ambient.vert?raw';
import ambientFrag from '../shaders/ambient.frag?raw';
import styles from './AmbientBackground.module.css';

export default function AmbientBackground() {
  const handleInit = useCallback(({ scene, camera }) => {
    camera.position.set(0, -1.2, 6.2);
    camera.lookAt(0, 0, 0);

    const planeGeo = new THREE.PlaneGeometry(18, 12, 96, 64);
    const waveMat = new THREE.ShaderMaterial({
      vertexShader: ambientVert,
      fragmentShader: ambientFrag,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
        uColorPrimary: { value: new THREE.Color('#F5B041') },
        uColorSecondary: { value: new THREE.Color('#38B2AC') },
        uColorBg: { value: new THREE.Color('#07060A') },
      },
    });

    const waveMesh = new THREE.Mesh(planeGeo, waveMat);
    waveMesh.rotation.x = -Math.PI * 0.28;
    waveMesh.position.y = -0.5;
    scene.add(waveMesh);

    // Fluid particle network
    const count = 90;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      velocities.push({
        x: (Math.random() - 0.5) * 0.18,
        y: (Math.random() - 0.5) * 0.14,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color('#F5B041'),
      size: 0.06,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const maxLines = 220;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#38B2AC'),
      transparent: true,
      opacity: 0.14,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    return {
      onUpdate(elapsed, delta, mouse, scrollY) {
        waveMat.uniforms.uTime.value = elapsed;
        waveMat.uniforms.uMouse.value.set(mouse.x, mouse.y);
        waveMat.uniforms.uScroll.value = scrollY;

        const posAttr = particleGeo.getAttribute('position');
        const arr = posAttr.array;

        for (let i = 0; i < count; i += 1) {
          const idx = i * 3;
          arr[idx] += velocities[i].x * delta;
          arr[idx + 1] += velocities[i].y * delta;

          if (arr[idx] > 7 || arr[idx] < -7) velocities[i].x *= -1;
          if (arr[idx + 1] > 4.5 || arr[idx + 1] < -4.5) velocities[i].y *= -1;
        }
        posAttr.needsUpdate = true;

        let lineIdx = 0;
        const thresholdSq = 2.6;
        for (let i = 0; i < count && lineIdx < maxLines; i += 1) {
          for (let j = i + 1; j < count && lineIdx < maxLines; j += 1) {
            const dx = arr[i * 3] - arr[j * 3];
            const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
            const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < thresholdSq) {
              const base = lineIdx * 6;
              linePositions[base] = arr[i * 3];
              linePositions[base + 1] = arr[i * 3 + 1];
              linePositions[base + 2] = arr[i * 3 + 2];
              linePositions[base + 3] = arr[j * 3];
              linePositions[base + 4] = arr[j * 3 + 1];
              linePositions[base + 5] = arr[j * 3 + 2];
              lineIdx += 1;
            }
          }
        }
        lineGeo.setDrawRange(0, lineIdx * 2);
        lineGeo.getAttribute('position').needsUpdate = true;

        particles.rotation.y = mouse.x * 0.06;
        particles.rotation.x = mouse.y * 0.04;
        lines.rotation.copy(particles.rotation);
      },
    };
  }, []);

  return (
    <div className={styles.ambientRoot} aria-hidden="true">
      <ThreeCanvas onInit={handleInit} pauseWhenHidden={false} />
    </div>
  );
}
