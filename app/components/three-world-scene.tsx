"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeWorldScene() {
  const host = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      setSupported(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#9ddfff");
    scene.fog = new THREE.Fog("#bdeaff", 25, 62);
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 12, 22);
    camera.lookAt(0, 2.2, 0);

    scene.add(new THREE.HemisphereLight("#e9f8ff", "#477b61", 2.1));
    const sun = new THREE.DirectionalLight("#fff1cf", 2.2);
    sun.position.set(-8, 15, 10);
    scene.add(sun);

    const mat = (color: string, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness });
    const grass = mat("#68d58b");
    const grassLight = mat("#8ce6a0");
    const sand = mat("#f5d69a");
    const wood = mat("#9c6744");
    const leafA = mat("#36b879");
    const leafB = mat("#69d88c");
    const white = mat("#ffffff");
    const blue = mat("#4b9cf4", 0.35);
    const purple = mat("#a27aff", 0.35);
    const orange = mat("#ffad56");
    const dark = mat("#3b5273");

    const ground = new THREE.Mesh(new THREE.CircleGeometry(28, 64), mat("#8bd9c0"));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.72;
    scene.add(ground);

    const islandBase = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.8, 1.4, 64), sand);
    islandBase.position.y = -0.05;
    scene.add(islandBase);
    const islandTop = new THREE.Mesh(new THREE.CylinderGeometry(9.15, 9.15, 0.65, 64), grass);
    islandTop.position.y = 0.78;
    scene.add(islandTop);
    const islandInner = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 7.5, 0.12, 64), grassLight);
    islandInner.position.y = 1.17;
    scene.add(islandInner);

    const path = new THREE.Mesh(new THREE.TorusGeometry(5.7, 0.48, 8, 80), sand);
    path.rotation.x = Math.PI / 2;
    path.position.y = 1.22;
    scene.add(path);

    function tree(x: number, z: number, scale = 1) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.26 * scale, 1.2 * scale, 7), wood);
      trunk.position.set(x, 1.65 * scale, z);
      scene.add(trunk);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(1.0 * scale, 2.2 * scale, 7), leafA);
      crown.position.set(x, 2.85 * scale, z);
      scene.add(crown);
      const crown2 = new THREE.Mesh(new THREE.SphereGeometry(0.72 * scale, 8, 7), leafB);
      crown2.position.set(x + 0.2 * scale, 3.3 * scale, z - 0.12 * scale);
      scene.add(crown2);
    }
    tree(-6.5, -2.5, 1.05); tree(6.4, -2.2, 0.9); tree(-5.6, 4.8, 0.75); tree(5.2, 5.1, 0.8);

    function portal(x: number, z: number, color: THREE.Material, ringColor: THREE.ColorRepresentation) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.65, 0.28, 24), dark);
      base.position.set(x, 1.36, z);
      scene.add(base);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.16, 12, 36), color);
      ring.position.set(x, 2.8, z);
      scene.add(ring);
      const inner = new THREE.Mesh(new THREE.CircleGeometry(0.88, 32), new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
      inner.position.set(x, 2.8, z);
      scene.add(inner);
      return ring;
    }
    const portalA = portal(-3.8, -4.1, purple, "#bca4ff");
    const portalB = portal(3.8, -4.1, blue, "#8ddcff");

    function avatar(x: number, z: number, shirt: THREE.Material, offset: number) {
      const group = new THREE.Group();
      group.position.set(x, 1.15, z);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.7, 4, 8), shirt);
      body.position.y = 0.85;
      group.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), mat("#f4c7a1"));
      head.position.y = 1.65;
      group.add(head);
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.39, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.48), dark);
      hair.position.y = 1.82;
      group.add(hair);
      for (const legX of [-0.17, 0.17]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.2), white);
        leg.position.set(legX, 0.22, 0);
        group.add(leg);
      }
      scene.add(group);
      return { group, offset };
    }
    const explorers = [
      avatar(-1.4, 1.7, orange, 0),
      avatar(1.25, 2.5, purple, 1.8),
      avatar(0.2, -0.2, blue, 3.2),
    ];

    const bench = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.22, 0.72), orange);
    seat.position.y = 1.4; bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 0.2), orange);
    back.position.set(0, 1.88, -0.26); bench.add(back);
    for (const x of [-0.85, 0.85]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.16), wood);
      leg.position.set(x, 1.0, 0.12); bench.add(leg);
    }
    bench.position.set(0, 0, 4.4);
    scene.add(bench);

    const clouds: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const cloud = new THREE.Group();
      for (let j = 0; j < 3; j++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.72 + (j === 1 ? 0.2 : 0), 10, 8), white);
        puff.position.set((j - 1) * 0.75, j === 1 ? 0.25 : 0, 0);
        cloud.add(puff);
      }
      cloud.position.set(-12 + i * 6, 8 + (i % 2) * 2, -9 - (i % 3) * 2);
      scene.add(cloud); clouds.push(cloud as unknown as THREE.Mesh);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let raf = 0;
    const clock = new THREE.Clock();
    const resize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        portalA.rotation.z = Math.sin(t * 0.9) * 0.08;
        portalB.rotation.z = -Math.sin(t * 0.8) * 0.08;
        portalA.rotation.y = t * 0.18;
        portalB.rotation.y = -t * 0.16;
        explorers.forEach(({ group, offset }) => {
          group.position.y = 1.15 + Math.sin(t * 1.6 + offset) * 0.06;
          group.rotation.y = Math.sin(t * 0.55 + offset) * 0.13;
        });
        clouds.forEach((cloud, i) => { cloud.position.x = -12 + ((t * 0.32 + i * 6) % 30); });
        camera.position.x = Math.sin(t * 0.12) * 0.35;
        camera.lookAt(0, 2.2, 0);
      }
      renderer.render(scene, camera);
      frame++;
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-scene-host three-world-scene" ref={host} role="img" aria-label="Pulau 3D Grisan Universe dengan avatar, pepohonan, dan portal permainan">
    {!supported && <div className="three-fallback">Perangkat ini belum mendukung tampilan 3D. Gunakan menu permainan di bawah.</div>}
    <div className="three-scene-caption"><span>GRISAN ISLAND</span><b>EXPLORE · LEARN · PLAY</b></div>
  </div>;
}
