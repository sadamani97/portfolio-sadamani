import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { AvatarMode } from '../../types/portfolio';
import { PROFILE_DATA } from '../../data/portfolioData';
import {
  waterDisplayFragmentShader,
  waterSimFragmentShader,
  waterVertexShader,
} from './asciiShaders';
import styles from './HeroAsciiCanvas.module.css';

interface PortraitPlaneProps {
  mode: AvatarMode;
  pointerUv: React.MutableRefObject<{ x: number; y: number }>;
  pendingDrop: React.MutableRefObject<number>;
  entranceActive: boolean;
}

const SIM_W = 192;
const SIM_H = 240;

function PortraitPlane({
  mode,
  pointerUv,
  pendingDrop,
  entranceActive,
}: PortraitPlaneProps) {
  const { gl } = useThree();
  const pingPongIdx = useRef<number>(0);
  const introDropped = useRef<boolean>(false);

  const [avatarTex, photoTex] = useLoader(THREE.TextureLoader, [
    PROFILE_DATA.avatarAsset,
    PROFILE_DATA.photoAsset,
  ]);

  useEffect(() => {
    if (avatarTex) avatarTex.colorSpace = THREE.SRGBColorSpace;
    if (photoTex) photoTex.colorSpace = THREE.SRGBColorSpace;
  }, [avatarTex, photoTex]);

  const targets = useMemo<[THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]>(() => {
    const opts: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
    };
    return [
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, opts),
      new THREE.WebGLRenderTarget(SIM_W, SIM_H, opts),
    ];
  }, []);

  const simScene = useMemo(() => new THREE.Scene(), []);
  const simCamera = useMemo(
    () => new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    []
  );

  const simUniforms = useMemo(
    () => ({
      uWaterTex: { value: targets[0].texture },
      uResolution: { value: new THREE.Vector2(SIM_W, SIM_H) },
      uMouseUv: { value: new THREE.Vector2(0.5, 0.5) },
      uDropStrength: { value: 0.0 },
      uDropRadius: { value: 0.045 },
      uDamping: { value: 0.978 },
    }),
    [targets]
  );

  const simMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: waterVertexShader,
        fragmentShader: waterSimFragmentShader,
        uniforms: simUniforms,
      }),
    [simUniforms]
  );

  useEffect(() => {
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMaterial);
    simScene.add(quad);
    return () => {
      simScene.remove(quad);
      quad.geometry.dispose();
      simMaterial.dispose();
      targets[0].dispose();
      targets[1].dispose();
    };
  }, [simMaterial, simScene, targets]);

  const displayUniforms = useMemo(
    () => ({
      uAvatarTex: { value: avatarTex ?? null },
      uPhotoTex: { value: photoTex ?? null },
      uWaterTex: { value: targets[0].texture },
      uResolution: { value: new THREE.Vector2(SIM_W, SIM_H) },
      uModeMix: { value: mode === 'photo' ? 1.0 : 0.0 },
      uColorSecondary: { value: new THREE.Color('#FA5069') },
      uColorBg: { value: new THREE.Color('#0D0D11') },
    }),
    [avatarTex, photoTex, targets]
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    const targetMix = mode === 'photo' ? 1.0 : 0.0;
    displayUniforms.uModeMix.value = THREE.MathUtils.lerp(
      displayUniforms.uModeMix.value,
      targetMix,
      dt * 6.0
    );

    // Subtle initial water drop when entrance becomes active
    if (entranceActive && !introDropped.current) {
      introDropped.current = true;
      pointerUv.current = { x: 0.5, y: 0.55 };
      pendingDrop.current = 0.28;
    }

    const readIdx = pingPongIdx.current;
    const writeIdx = 1 - readIdx;

    simUniforms.uWaterTex.value = targets[readIdx]!.texture;
    simUniforms.uMouseUv.value.set(pointerUv.current.x, pointerUv.current.y);
    simUniforms.uDropStrength.value = pendingDrop.current;
    pendingDrop.current = 0.0;

    const prevTarget = gl.getRenderTarget();
    gl.setRenderTarget(targets[writeIdx]!);
    gl.render(simScene, simCamera);
    gl.setRenderTarget(prevTarget);

    displayUniforms.uWaterTex.value = targets[writeIdx]!.texture;
    pingPongIdx.current = writeIdx;
  });

  return (
    <mesh>
      <planeGeometry args={[3.15, 4.05, 1, 1]} />
      <shaderMaterial
        vertexShader={waterVertexShader}
        fragmentShader={waterDisplayFragmentShader}
        uniforms={displayUniforms}
      />
    </mesh>
  );
}

interface HeroAsciiCanvasProps {
  entranceActive: boolean;
}

export default function HeroAsciiCanvas({ entranceActive }: HeroAsciiCanvasProps) {
  const mode: AvatarMode = 'photo';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerUv = useRef<{ x: number; y: number }>({ x: 0.5, y: 0.5 });
  const pendingDrop = useRef<number>(0);

  const updatePointer = (clientX: number, clientY: number, strength: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const nx = (clientX - rect.left) / rect.width;
    const ny = 1.0 - (clientY - rect.top) / rect.height;
    pointerUv.current = {
      x: Math.min(1, Math.max(0, nx)),
      y: Math.min(1, Math.max(0, ny)),
    };
    pendingDrop.current = Math.max(pendingDrop.current, strength);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(e.clientX, e.clientY, 0.22);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointer(e.clientX, e.clientY, 0.45);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.orbitalStage}>
        <div
          ref={containerRef}
          className={styles.canvasBox}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
        >
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 4.4], fov: 46 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <PortraitPlane
              mode={mode}
              pointerUv={pointerUv}
              pendingDrop={pendingDrop}
              entranceActive={entranceActive}
            />
          </Canvas>
        </div>
      </div>
    </div>
  );
}
