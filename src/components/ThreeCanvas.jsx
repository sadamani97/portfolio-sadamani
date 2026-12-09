import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import styles from './ThreeCanvas.module.css';

function disposeObject(obj) {
  if (!obj) return;
  if (obj.geometry) {
    obj.geometry.dispose();
  }
  if (obj.material) {
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    materials.forEach((mat) => {
      if (!mat) return;
      Object.values(mat).forEach((val) => {
        if (val && typeof val === 'object' && typeof val.dispose === 'function') {
          val.dispose();
        }
      });
      if (mat.uniforms) {
        Object.values(mat.uniforms).forEach((uniform) => {
          if (uniform?.value && typeof uniform.value.dispose === 'function') {
            uniform.value.dispose();
          }
        });
      }
      mat.dispose();
    });
  }
}

export default function ThreeCanvas({
  onInit,
  className = '',
  cameraFov = 45,
  cameraPosition = [0, 0, 5],
  pauseWhenHidden = true,
}) {
  const containerRef = useRef(null);
  const onInitRef = useRef(onInit);
  onInitRef.current = onInit;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(cameraFov, width / height, 0.1, 100);
    camera.position.set(cameraPosition[0], cameraPosition[1], cameraPosition[2]);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = window.scrollY;
    let isVisible = true;
    let frameId = null;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouse.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handleWindowMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('mousemove', handleWindowMouseMove, { passive: true });
    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const lifecycle = onInitRef.current
      ? onInitRef.current({ scene, camera, renderer, container })
      : null;

    const handleResize = () => {
      if (!container) return;
      const nextW = container.clientWidth || 1;
      const nextH = container.clientHeight || 1;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
      if (lifecycle?.onResize) {
        lifecycle.onResize(nextW, nextH);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let intersectionObserver = null;
    if (pauseWhenHidden && typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      intersectionObserver.observe(container);
    }

    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (pauseWhenHidden && !isVisible) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      if (lifecycle?.onUpdate) {
        lifecycle.onUpdate(elapsed, delta, mouse, scrollY);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();

      if (lifecycle?.onDispose) {
        lifecycle.onDispose();
      }

      scene.traverse((object) => {
        disposeObject(object);
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cameraFov, pauseWhenHidden]);

  return <div ref={containerRef} className={`${styles.canvasWrapper} ${className}`} />;
}
