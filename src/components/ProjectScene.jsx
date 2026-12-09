import { useCallback } from 'react';
import * as THREE from 'three';
import ThreeCanvas from './ThreeCanvas';
import projectWaveVert from '../shaders/projectWave.vert?raw';
import projectWaveFrag from '../shaders/projectWave.frag?raw';

const COLOR_CYAN = 0xf5b041;
const COLOR_INDIGO = 0x38b2ac;

function buildWarehouseScene(scene) {
  const group = new THREE.Group();

  const grid = new THREE.GridHelper(6, 12, COLOR_CYAN, COLOR_INDIGO);
  grid.position.y = -1.1;
  grid.material.transparent = true;
  grid.material.opacity = 0.45;
  group.add(grid);

  const pulseMat = new THREE.ShaderMaterial({
    vertexShader: projectWaveVert,
    fragmentShader: projectWaveFrag,
    transparent: true,
    wireframe: true,
    uniforms: {
      uTime: { value: 0 },
      uMode: { value: 1.0 },
      uColorPrimary: { value: new THREE.Color('#F5B041') },
      uColorSecondary: { value: new THREE.Color('#38B2AC') },
    },
  });
  const pulsePlane = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 5.5, 28, 28), pulseMat);
  pulsePlane.rotation.x = -Math.PI / 2;
  pulsePlane.position.y = -1.08;
  group.add(pulsePlane);

  const cubes = [];
  const boxGeo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
  const edgeGeo = new THREE.EdgesGeometry(boxGeo);

  for (let i = 0; i < 12; i += 1) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const mat = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? COLOR_CYAN : COLOR_INDIGO,
      transparent: true,
      opacity: 0.18,
    });
    const cube = new THREE.Mesh(boxGeo, mat);
    const wire = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({ color: i % 2 === 0 ? COLOR_CYAN : COLOR_INDIGO })
    );
    cube.add(wire);
    cube.position.set((col - 1) * 1.15, (row - 1.5) * 0.65, ((i % 2) - 0.5) * 0.9);
    group.add(cube);
    cubes.push({ mesh: cube, baseY: cube.position.y, phase: i * 0.55 });
  }

  scene.add(group);

  return (elapsed, mouse) => {
    pulseMat.uniforms.uTime.value = elapsed;
    group.rotation.y = elapsed * 0.22 + mouse.x * 0.35;
    group.rotation.x = 0.22 + mouse.y * 0.15;
    cubes.forEach((c) => {
      c.mesh.position.y = c.baseY + Math.sin(elapsed * 1.6 + c.phase) * 0.12;
      c.mesh.rotation.y = elapsed * 0.5 + c.phase;
    });
  };
}

function buildCurrencyWaveScene(scene) {
  const group = new THREE.Group();

  const waveMat = new THREE.ShaderMaterial({
    vertexShader: projectWaveVert,
    fragmentShader: projectWaveFrag,
    transparent: true,
    wireframe: true,
    uniforms: {
      uTime: { value: 0 },
      uMode: { value: 0.0 },
      uColorPrimary: { value: new THREE.Color('#F5B041') },
      uColorSecondary: { value: new THREE.Color('#38B2AC') },
    },
  });

  const terrain = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.2, 48, 32), waveMat);
  terrain.rotation.x = -Math.PI * 0.36;
  terrain.position.y = -0.35;
  group.add(terrain);

  // Floating glowing financial line-graph curve
  const points = [];
  for (let i = 0; i <= 40; i += 1) {
    const x = (i / 40 - 0.5) * 4.8;
    const y = Math.sin(i * 0.45) * 0.45 + 0.6;
    points.push(new THREE.Vector3(x, y, 0.3));
  }
  const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
  const lineMat = new THREE.LineBasicMaterial({ color: COLOR_CYAN });
  const graphLine = new THREE.Line(lineGeo, lineMat);
  group.add(graphLine);

  scene.add(group);

  return (elapsed, mouse) => {
    waveMat.uniforms.uTime.value = elapsed;
    group.rotation.y = mouse.x * 0.3 + Math.sin(elapsed * 0.3) * 0.12;
    group.rotation.x = mouse.y * 0.15;

    const attr = lineGeo.getAttribute('position');
    for (let i = 0; i < attr.count; i += 1) {
      const x = attr.getX(i);
      const y = Math.sin(x * 1.8 + elapsed * 2.2) * 0.36 + Math.cos(x * 3.1 - elapsed) * 0.16 + 0.65;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  };
}

function buildHostelBuildingScene(scene) {
  const group = new THREE.Group();

  // Isometric architectural wireframe shell
  const shellGeo = new THREE.BoxGeometry(2.4, 3.0, 1.8);
  const shellEdges = new THREE.EdgesGeometry(shellGeo);
  const shellWire = new THREE.LineSegments(
    shellEdges,
    new THREE.LineBasicMaterial({ color: COLOR_INDIGO, transparent: true, opacity: 0.75 })
  );
  group.add(shellWire);

  // Illuminated room blocks representing occupancy
  const roomGeo = new THREE.BoxGeometry(0.48, 0.36, 0.48);
  const rooms = [];
  for (let floor = 0; floor < 4; floor += 1) {
    for (let col = 0; col < 3; col += 1) {
      for (let depth = 0; depth < 2; depth += 1) {
        const occupied = (floor + col + depth) % 3 !== 0;
        const mat = new THREE.MeshBasicMaterial({
          color: occupied ? COLOR_CYAN : COLOR_INDIGO,
          transparent: true,
          opacity: occupied ? 0.55 : 0.15,
        });
        const room = new THREE.Mesh(roomGeo, mat);
        room.position.set(
          (col - 1) * 0.72,
          (floor - 1.5) * 0.68,
          (depth - 0.5) * 0.75
        );
        group.add(room);
        rooms.push({ mat, occupied, phase: floor * 0.7 + col * 0.5 + depth });
      }
    }
  }

  scene.add(group);

  return (elapsed, mouse) => {
    group.rotation.y = Math.PI * 0.25 + elapsed * 0.22 + mouse.x * 0.4;
    group.rotation.x = 0.28 + mouse.y * 0.18;
    rooms.forEach((r) => {
      if (r.occupied) {
        r.mat.opacity = 0.4 + Math.sin(elapsed * 2.0 + r.phase) * 0.25;
      }
    });
  };
}

function buildEcommerceOrbitScene(scene) {
  const group = new THREE.Group();

  // Central glowing cyan shopping node
  const coreGeo = new THREE.IcosahedronGeometry(0.68, 1);
  const coreWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreGeo),
    new THREE.LineBasicMaterial({ color: COLOR_CYAN })
  );
  const coreMesh = new THREE.Mesh(
    coreGeo,
    new THREE.MeshBasicMaterial({ color: COLOR_CYAN, transparent: true, opacity: 0.18 })
  );
  coreMesh.add(coreWire);
  group.add(coreMesh);

  // Orbital rings
  const ringGeo = new THREE.TorusGeometry(1.75, 0.015, 12, 72);
  const ring1 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: COLOR_INDIGO, transparent: true, opacity: 0.45 }));
  ring1.rotation.x = Math.PI * 0.38;
  group.add(ring1);

  const ring2 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: COLOR_CYAN, transparent: true, opacity: 0.35 }));
  ring2.rotation.x = -Math.PI * 0.35;
  ring2.rotation.y = Math.PI * 0.25;
  group.add(ring2);

  // Floating product pedestals
  const pedestals = [];
  const pedGeo = new THREE.OctahedronGeometry(0.28, 0);
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    const ped = new THREE.Mesh(
      pedGeo,
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? COLOR_CYAN : COLOR_INDIGO,
        wireframe: true,
      })
    );
    group.add(ped);
    pedestals.push({ mesh: ped, angle, radius: 1.75 });
  }

  scene.add(group);

  return (elapsed, mouse) => {
    coreMesh.rotation.y = elapsed * 0.5;
    coreMesh.rotation.x = elapsed * 0.3;
    group.rotation.y = mouse.x * 0.35;
    group.rotation.x = mouse.y * 0.2;

    pedestals.forEach((p, idx) => {
      const a = p.angle + elapsed * 0.55;
      p.mesh.position.set(
        Math.cos(a) * p.radius,
        Math.sin(elapsed * 1.4 + idx) * 0.35,
        Math.sin(a) * p.radius
      );
      p.mesh.rotation.y = elapsed * 1.1;
    });
  };
}

function buildRelationalNetworkScene(scene) {
  const group = new THREE.Group();
  const nodeGeo = new THREE.SphereGeometry(0.14, 16, 16);

  const nodes = [];
  const nodeCount = 14;
  for (let i = 0; i < nodeCount; i += 1) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = i === 0 ? 0 : 1.55;
    const pos = new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
    const sphere = new THREE.Mesh(
      nodeGeo,
      new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? COLOR_CYAN : COLOR_INDIGO })
    );
    sphere.position.copy(pos);
    group.add(sphere);
    nodes.push(pos);
  }

  // Foreign-key edges
  const edgePts = [];
  for (let i = 0; i < nodeCount; i += 1) {
    for (let j = i + 1; j < nodeCount; j += 1) {
      if (nodes[i].distanceTo(nodes[j]) < 1.95) {
        edgePts.push(nodes[i], nodes[j]);
      }
    }
  }
  const lineGeo = new THREE.BufferGeometry().setFromPoints(edgePts);
  const lines = new THREE.LineSegments(
    lineGeo,
    new THREE.LineBasicMaterial({ color: COLOR_CYAN, transparent: true, opacity: 0.42 })
  );
  group.add(lines);

  scene.add(group);

  return (elapsed, mouse) => {
    group.rotation.y = elapsed * 0.25 + mouse.x * 0.45;
    group.rotation.x = mouse.y * 0.25 + Math.sin(elapsed * 0.3) * 0.1;
  };
}

function buildUserVaultScene(scene) {
  const group = new THREE.Group();

  const rings = [];
  for (let i = 0; i < 3; i += 1) {
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.85 + i * 0.45, 0.025, 16, 6),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? COLOR_CYAN : COLOR_INDIGO,
        transparent: true,
        opacity: 0.75 - i * 0.15,
      })
    );
    group.add(torus);
    rings.push(torus);
  }

  const core = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.45, 0),
    new THREE.MeshBasicMaterial({ color: COLOR_CYAN, wireframe: true })
  );
  group.add(core);
  scene.add(group);

  return (elapsed, mouse) => {
    group.rotation.y = mouse.x * 0.4;
    group.rotation.x = mouse.y * 0.3;
    core.rotation.y = elapsed * 0.7;
    core.rotation.x = elapsed * 0.4;
    rings.forEach((r, idx) => {
      r.rotation.z = elapsed * (0.35 + idx * 0.18) * (idx % 2 === 0 ? 1 : -1);
      r.rotation.x = Math.sin(elapsed * 0.6 + idx) * 0.4;
    });
  };
}

function buildSocialArcScene(scene) {
  const group = new THREE.Group();
  const cardGeo = new THREE.PlaneGeometry(1.05, 1.45);
  const edgeGeo = new THREE.EdgesGeometry(cardGeo);

  const cards = [];
  const total = 5;
  for (let i = 0; i < total; i += 1) {
    const offset = i - (total - 1) / 2;
    const angle = offset * 0.32;
    const card = new THREE.Mesh(
      cardGeo,
      new THREE.MeshBasicMaterial({
        color: i === 2 ? COLOR_CYAN : COLOR_INDIGO,
        transparent: true,
        opacity: i === 2 ? 0.22 : 0.12,
        side: THREE.DoubleSide,
      })
    );
    const border = new THREE.LineSegments(
      edgeGeo,
      new THREE.LineBasicMaterial({ color: i === 2 ? COLOR_CYAN : COLOR_INDIGO })
    );
    card.add(border);

    card.position.set(Math.sin(angle) * 2.1, offset * 0.04, Math.cos(angle) * 0.85 - 0.6);
    card.rotation.y = -angle * 0.85;
    group.add(card);
    cards.push({ mesh: card, baseY: card.position.y, phase: i * 0.6 });
  }

  scene.add(group);

  return (elapsed, mouse) => {
    group.rotation.y = mouse.x * 0.32;
    group.rotation.x = mouse.y * 0.14;
    cards.forEach((c) => {
      c.mesh.position.y = c.baseY + Math.sin(elapsed * 1.4 + c.phase) * 0.1;
    });
  };
}

const SCENE_BUILDERS = {
  warehouse: buildWarehouseScene,
  currencyWave: buildCurrencyWaveScene,
  hostelBuilding: buildHostelBuildingScene,
  ecommerceOrbit: buildEcommerceOrbitScene,
  relationalNetwork: buildRelationalNetworkScene,
  userVault: buildUserVaultScene,
  socialArc: buildSocialArcScene,
};

export default function ProjectScene({ sceneType }) {
  const handleInit = useCallback(
    ({ scene, camera }) => {
      camera.position.set(0, 0.2, 4.8);
      const builder = SCENE_BUILDERS[sceneType] || buildWarehouseScene;
      const updateFn = builder(scene);

      return {
        onUpdate(elapsed, _delta, mouse) {
          if (updateFn) updateFn(elapsed, mouse);
        },
      };
    },
    [sceneType]
  );

  return <ThreeCanvas onInit={handleInit} cameraFov={45} cameraPosition={[0, 0.2, 4.8]} />;
}
