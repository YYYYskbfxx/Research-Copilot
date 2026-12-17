import * as THREE from '../vendor/three.module.js';

const container = document.querySelector('#research-scene');
if (container) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 7;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.append(renderer.domElement);
    container.dataset.threeReady = 'true';

    const group = new THREE.Group();
    scene.add(group);
    const anchors = [new THREE.Vector3(-1.7, 0.3, 0), new THREE.Vector3(1.35, 0.85, -0.4), new THREE.Vector3(0.6, -1.15, 0.2)];
    const anchorGeometry = new THREE.IcosahedronGeometry(0.24, 1);
    const anchorMaterial = new THREE.MeshBasicMaterial({ color: 0x39825d, wireframe: true, transparent: true, opacity: 0.7 });
    for (const position of anchors) {
      const anchor = new THREE.Mesh(anchorGeometry, anchorMaterial);
      anchor.position.copy(position);
      group.add(anchor);
    }

    const nodeGeometry = new THREE.SphereGeometry(0.07, 10, 10);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x69a985, transparent: true, opacity: 0.72 });
    const nodes = [];
    const linkPositions = [];
    for (let i = 0; i < 22; i++) {
      const position = new THREE.Vector3((Math.random() - 0.5) * 8.5, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 2.5);
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.copy(position);
      group.add(node);
      const anchor = anchors[i % anchors.length];
      nodes.push({ position, anchor });
      linkPositions.push(...position.toArray(), ...anchor.toArray());
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linkPositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x70ae88, transparent: true, opacity: 0.22, depthWrite: false });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const pulseGeometry = new THREE.SphereGeometry(0.055, 8, 8);
    const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0x256647, transparent: true, opacity: 0.85 });
    const pulses = nodes.slice(0, 9).map((path, index) => {
      const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
      pulse.userData.offset = index / 9;
      group.add(pulse);
      return { pulse, path };
    });

    const pointer = new THREE.Vector2();
    const intro = container.closest('.intro');
    const onPointerMove = event => {
      const rect = intro.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
    };
    const onPointerLeave = () => pointer.set(0, 0);
    intro.addEventListener('pointermove', onPointerMove);
    intro.addEventListener('pointerleave', onPointerLeave);

    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let frame = 0;
    let disposed = false;
    const render = time => {
      if (disposed) return;
      const t = time * 0.001;
      group.rotation.y += (pointer.x * 0.1 - group.rotation.y) * 0.03;
      group.rotation.x += (-pointer.y * 0.06 - group.rotation.x) * 0.03;
      group.position.y = Math.sin(t * 0.5) * 0.06;
      for (const { pulse, path } of pulses) {
        const progress = (t * 0.1 + pulse.userData.offset) % 1;
        pulse.position.lerpVectors(path.position, path.anchor, progress);
        pulse.scale.setScalar(Math.sin(progress * Math.PI) * 0.7 + 0.3);
      }
      renderer.render(scene, camera);
      if (!reducedMotion) frame = requestAnimationFrame(render);
    };
    render(0);

    const dispose = () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      intro.removeEventListener('pointermove', onPointerMove);
      intro.removeEventListener('pointerleave', onPointerLeave);
      for (const geometry of [anchorGeometry, nodeGeometry, lineGeometry, pulseGeometry]) geometry.dispose();
      for (const material of [anchorMaterial, nodeMaterial, lineMaterial, pulseMaterial]) material.dispose();
      renderer.dispose();
    };
    window.addEventListener('pagehide', dispose, { once: true });
  } catch {
    container.hidden = true;
  }
}
