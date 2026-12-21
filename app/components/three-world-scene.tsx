"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type LoungePlayer = { display_name: string; avatar_key: string };

export default function ThreeWorldScene({ players = [] }: { players?: LoungePlayer[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);
  const playersRef = useRef(players);
  const playerSignatureRef = useRef("");
  playersRef.current = players;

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

    // Online participants appear as simple 3D explorers in the shared lounge.
    const avatarLayer = new THREE.Group();
    scene.add(avatarLayer);
    const skinMaterial = mat("#ffd2a6");
    const legMaterial = mat("#334b70");
    const avatarColors = ["#ff8a65", "#4f9cff", "#a78bfa", "#34c78b", "#ffc94d"];
    function syncLoungeAvatars() {
      const current = playersRef.current;
      const signature = current.map((p) => p.display_name + ":" + p.avatar_key).join("|");
      if (signature === playerSignatureRef.current) return;
      playerSignatureRef.current = signature;
      while (avatarLayer.children.length) {
        const old = avatarLayer.children[0] as THREE.Group;
        avatarLayer.remove(old);
        old.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
      }
      current.slice(0, 12).forEach((participant, index) => {
        const avatar = new THREE.Group();
        const angle = (index / Math.max(1, Math.min(current.length, 12))) * Math.PI * 2;
        avatar.position.set(Math.cos(angle) * 2.65, 1.22, Math.sin(angle) * 2.05);
        const shirt = mat(avatarColors[index % avatarColors.length]);
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), shirt);
        body.scale.set(0.82, 1.12, 0.58);
        body.position.y = 0.92;
        avatar.add(body);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 14, 12), skinMaterial);
        head.position.y = 1.72;
        avatar.add(head);
        const hair = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 8), mat("#493b35"));
        hair.scale.set(1, 0.42, 0.95);
        hair.position.set(0, 2.0, -0.03);
        avatar.add(hair);
        for (const side of [-1, 1]) {
          const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.48, 3, 6), shirt);
          arm.position.set(side * 0.48, 0.95, 0);
          arm.rotation.z = side * -0.18;
          avatar.add(arm);
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 3, 6), legMaterial);
          leg.position.set(side * 0.19, 0.27, 0);
          avatar.add(leg);
        }
        avatar.userData.bobOffset = index * 0.7;
        avatarLayer.add(avatar);
      });
    }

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
      syncLoungeAvatars();
      if (!reducedMotion) {
        avatarLayer.children.forEach((avatar) => {
          avatar.position.y = 1.22 + Math.sin(t * 2 + Number(avatar.userData.bobOffset || 0)) * 0.055;
        });
        portalA.rotation.z = Math.sin(t * 0.9) * 0.08;
        portalB.rotation.z = -Math.sin(t * 0.8) * 0.08;
        portalA.rotation.y = t * 0.18;
        portalB.rotation.y = -t * 0.16;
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

  return <div className="three-scene-host three-world-scene" ref={host} role="img" aria-label="Ruang tunggu 3D Grisan Universe dengan pulau, pepohonan, dan portal">
    {!supported && <div className="three-fallback">Perangkat ini belum mendukung tampilan 3D. Gunakan menu permainan di bawah.</div>}
    <div className="three-scene-caption"><span>GRISAN ISLAND</span><b>EXPLORE · LEARN · PLAY</b></div>
  </div>;
}
