import { useCallback } from 'react';
import * as THREE from 'three';
import ThreeCanvas from './ThreeCanvas';
import { PERSONAL_INFO } from '../data/portfolioData';
import styles from './WalkingAvatarStage.module.css';

function createFaceTexture(imageUrl, onReady) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = imageUrl;
  img.onload = () => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Crop face region from the uploaded full-body photo
    const sx = img.width * 0.37;
    const sy = img.height * 0.11;
    const sw = img.width * 0.25;
    const sh = img.width * 0.25;

    ctx.fillStyle = '#C8926E';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);

    // Subtle warm cinematic vignette around edges so it blends onto the 3D head
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.32,
      size * 0.5,
      size * 0.5,
      size * 0.55
    );
    grad.addColorStop(0, 'rgba(200, 146, 110, 0)');
    grad.addColorStop(1, 'rgba(18, 16, 22, 0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    onReady(texture);
  };
}

export default function WalkingAvatarStage() {
  const handleInit = useCallback(({ scene, camera }) => {
    camera.position.set(0, 0.35, 5.4);

    // Cinematic 3-point lighting (Warm Gold Key + Teal Rim + Soft Fill)
    const ambientLight = new THREE.AmbientLight(0xf9f6f0, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf5b041, 1.85);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38b2ac, 1.35);
    rimLight.position.set(-4, 2.5, -2.5);
    scene.add(rimLight);

    // Materials matching Sadamani's uploaded photo (white shirt, blue jeans, tan skin, dark hair)
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc8926e,
      roughness: 0.55,
      metalness: 0.05,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x16161a,
      roughness: 0.75,
      metalness: 0.1,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0xf4f1ea,
      roughness: 0.65,
      metalness: 0.04,
    });
    const jeansMat = new THREE.MeshStandardMaterial({
      color: 0x24527a,
      roughness: 0.72,
      metalness: 0.06,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.5,
      metalness: 0.2,
    });
    const soleMat = new THREE.MeshStandardMaterial({
      color: 0xf5b041,
      emissive: 0xf5b041,
      emissiveIntensity: 0.35,
    });

    const avatarRoot = new THREE.Group();
    scene.add(avatarRoot);

    // Ground spotlight ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5b041,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
    });
    const groundRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.64, 48), ringMat);
    groundRing.rotation.x = -Math.PI / 2;
    groundRing.position.y = -1.38;
    avatarRoot.add(groundRing);

    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.45,
    });
    const groundShadow = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), shadowMat);
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.y = -1.39;
    avatarRoot.add(groundShadow);

    // Hips / Pelvis
    const hipsGroup = new THREE.Group();
    hipsGroup.position.y = -0.15;
    avatarRoot.add(hipsGroup);

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.28), jeansMat);
    hipsGroup.add(pelvis);

    // Torso (White collared shirt)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 0.12;
    hipsGroup.add(torsoGroup);

    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.68, 0.3), shirtMat);
    chest.position.y = 0.34;
    torsoGroup.add(chest);

    // Shirt collar accent
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.08, 16), shirtMat);
    collar.position.y = 0.7;
    torsoGroup.add(collar);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.y = 0.84;
    torsoGroup.add(headGroup);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 16), skinMat);
    neck.position.y = -0.06;
    headGroup.add(neck);

    const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 28), skinMat);
    headSphere.position.y = 0.18;
    headSphere.scale.set(0.92, 1.08, 0.96);
    headGroup.add(headSphere);

    // Face portrait disc mapped onto front of 3D head
    const faceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.5,
      metalness: 0.05,
      transparent: true,
    });
    const faceDisc = new THREE.Mesh(new THREE.CircleGeometry(0.21, 32), faceMat);
    faceDisc.position.set(0, 0.18, 0.235);
    headGroup.add(faceDisc);

    let loadedFaceTex = null;
    createFaceTexture(PERSONAL_INFO.avatarSourceImage, (tex) => {
      loadedFaceTex = tex;
      faceMat.map = tex;
      faceMat.needsUpdate = true;
    });

    // Sculpted Hair Cap
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.275, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55),
      hairMat
    );
    hairCap.position.set(0, 0.21, -0.02);
    hairCap.rotation.x = -0.22;
    headGroup.add(hairCap);

    // Helper for arms (white rolled-up sleeve + tan forearm + hand)
    function createArm(side) {
      const armPivot = new THREE.Group();
      armPivot.position.set(side * 0.37, 0.62, 0);

      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.32, 14), shirtMat);
      sleeve.position.y = -0.15;
      armPivot.add(sleeve);

      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.3, 14), skinMat);
      forearm.position.y = -0.44;
      armPivot.add(forearm);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), skinMat);
      hand.position.y = -0.6;
      armPivot.add(hand);

      return armPivot;
    }

    const leftArm = createArm(-1);
    const rightArm = createArm(1);
    torsoGroup.add(leftArm);
    torsoGroup.add(rightArm);

    // Helper for legs (blue jeans thigh + knee pivot + calf + sneaker)
    function createLeg(side) {
      const hipPivot = new THREE.Group();
      hipPivot.position.set(side * 0.15, -0.06, 0);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.52, 14), jeansMat);
      thigh.position.y = -0.26;
      hipPivot.add(thigh);

      const kneePivot = new THREE.Group();
      kneePivot.position.y = -0.52;
      hipPivot.add(kneePivot);

      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.075, 0.52, 14), jeansMat);
      calf.position.y = -0.26;
      kneePivot.add(calf);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.28), shoeMat);
      shoe.position.set(0, -0.55, 0.05);
      kneePivot.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.03, 0.29), soleMat);
      sole.position.set(0, -0.61, 0.05);
      kneePivot.add(sole);

      return { hipPivot, kneePivot };
    }

    const leftLeg = createLeg(-1);
    const rightLeg = createLeg(1);
    hipsGroup.add(leftLeg.hipPivot);
    hipsGroup.add(rightLeg.hipPivot);

    let lastScrollY = window.scrollY;
    let walkPhase = 0;
    let walkActivity = 0;

    return {
      onUpdate(elapsed, delta, mouse, scrollY) {
        const scrollDelta = scrollY - lastScrollY;
        lastScrollY = scrollY;

        if (Math.abs(scrollDelta) > 0.2) {
          walkPhase += scrollDelta * 0.032;
          walkActivity = Math.min(1, walkActivity + Math.abs(scrollDelta) * 0.04);
        } else {
          walkActivity = Math.max(0, walkActivity - delta * 2.2);
        }

        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const scrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

        // Smoothly glide avatar from Hero right-stage to side-walker position during scroll
        const isMobile = window.innerWidth < 960;
        const heroX = isMobile ? 0 : 1.55;
        const sideX = isMobile ? 1.05 : 2.35;
        const targetX = scrollProgress < 0.08
          ? heroX
          : THREE.MathUtils.lerp(heroX, sideX, Math.min(1, (scrollProgress - 0.08) / 0.12));

        const targetScale = scrollProgress < 0.08
          ? (isMobile ? 0.72 : 1.05)
          : (isMobile ? 0.56 : 0.78);

        const targetY = scrollProgress < 0.08
          ? (isMobile ? -0.35 : -0.05)
          : -0.35;

        avatarRoot.position.x += (targetX - avatarRoot.position.x) * 0.08;
        avatarRoot.position.y += (targetY - avatarRoot.position.y) * 0.08;
        avatarRoot.scale.setScalar(
          avatarRoot.scale.x + (targetScale - avatarRoot.scale.x) * 0.08
        );

        // Turn slightly into walking direction when scrolling, face viewer on Hero
        const targetRotY = scrollProgress < 0.08
          ? -0.25 + mouse.x * 0.25
          : -0.55 + mouse.x * 0.2;
        avatarRoot.rotation.y += (targetRotY - avatarRoot.rotation.y) * 0.08;

        // Articulated stride + subtle idle breathing
        const stride = walkActivity;
        const idleBreath = Math.sin(elapsed * 2.0) * 0.025;

        leftLeg.hipPivot.rotation.x = Math.sin(walkPhase) * 0.62 * stride;
        rightLeg.hipPivot.rotation.x = -Math.sin(walkPhase) * 0.62 * stride;
        leftLeg.kneePivot.rotation.x = Math.max(0, -Math.cos(walkPhase)) * 0.65 * stride;
        rightLeg.kneePivot.rotation.x = Math.max(0, Math.cos(walkPhase)) * 0.65 * stride;

        leftArm.rotation.x = -Math.sin(walkPhase) * 0.48 * stride + idleBreath;
        rightArm.rotation.x = Math.sin(walkPhase) * 0.48 * stride - idleBreath;

        hipsGroup.position.y = -0.15 + Math.abs(Math.sin(walkPhase)) * 0.07 * stride + idleBreath * 0.5;
        torsoGroup.rotation.y = Math.sin(walkPhase) * 0.09 * stride;
        headGroup.rotation.y = mouse.x * 0.22;
        headGroup.rotation.x = -mouse.y * 0.12;

        ringMat.opacity = 0.35 + Math.sin(elapsed * 2.4) * 0.12;
      },
      onDispose() {
        if (loadedFaceTex) loadedFaceTex.dispose();
      },
    };
  }, []);

  return (
    <div className={styles.avatarOverlay} aria-hidden="true">
      <ThreeCanvas onInit={handleInit} cameraFov={42} cameraPosition={[0, 0.35, 5.4]} pauseWhenHidden={false} />
      <div className={styles.walkBadge}>
        <span className={styles.pulseDot} />
        <span>Scroll to Walk</span>
      </div>
    </div>
  );
}
