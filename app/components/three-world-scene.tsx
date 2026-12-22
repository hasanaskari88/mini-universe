"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type LoungePlayer = { display_name: string; avatar_key: string };

export default function ThreeWorldScene({ players = [], onEnter }: { players?: LoungePlayer[]; onEnter?: () => void }) {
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
        const colorByAvatar: Record<string, string> = { "explorer-01": "#ff8a65", "comet-02": "#4f9cff", "leaf-03": "#34c78b", "star-04": "#a78bfa" };\n        const shirt = mat(colorByAvatar[participant.avatar_key] || avatarColors[index % avatarColors.length]);
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), shirt);
        body.scale.set(0.82, 1.12, 0.58);
        body.position.y = 0.92;
        avatar.add(body);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 14, 12), mat("#ffd2a6"));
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
          const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 3, 6), mat("#334b70"));
          leg.position.set(side * 0.19, 0.27, 0);
          avatar.add(leg);
        }
        avatar.userData.bobOffset = index * 0.7;
        avatarLayer.add(avatar);
      });
    }

    // Avatar pemain lokal: bergerak langsung di dunia Lounge dengan keyboard.
    const localAvatar = new THREE.Group();
    localAvatar.position.set(0, 1.22, 4.8);
    const localShirt = mat("#ff9b54");
    const localBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.58, 4, 8), localShirt);
    localBody.position.y = 1.05;
    localAvatar.add(localBody);
    const localHead = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), mat("#ffd2a6"));
    localHead.position.y = 1.82;
    localAvatar.add(localHead);
    const localHair = new THREE.Mesh(new THREE.SphereGeometry(0.37, 12, 8), mat("#493b35"));
    localHair.scale.set(1, 0.42, 0.95); localHair.position.set(0, 2.08, -0.02); localAvatar.add(localHair);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.45, 3, 6), localShirt);
      arm.position.set(side * 0.43, 1.05, 0); arm.rotation.z = side * -0.18; localAvatar.add(arm);
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.42, 3, 6), mat("#334b70"));
      leg.position.set(side * 0.18, 0.28, 0); localAvatar.add(leg);
    }
    scene.add(localAvatar);
    const heldKeys = new Set<string>();
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
      heldKeys.add(event.key.toLowerCase());
      if (event.key.toLowerCase() === "e" && Math.hypot(localAvatar.position.x - 3.8, localAvatar.position.z + 4.1) < 2.6) onEnter?.();
    };
    const onKeyUp = (event: KeyboardEvent) => heldKeys.delete(event.key.toLowerCase());
    const onPointerDown = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const pointer = new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
      const raycaster = new THREE.Raycaster(); raycaster.setFromCamera(pointer, camera);
      if (raycaster.intersectObjects([portalB], false).length && Math.hypot(localAvatar.position.x - 3.8, localAvatar.position.z + 4.1) < 4.2) onEnter?.();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);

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
      const speed = 0.11;
      if (heldKeys.has("a") || heldKeys.has("arrowleft")) localAvatar.position.x -= speed;
      if (heldKeys.has("d") || heldKeys.has("arrowright")) localAvatar.position.x += speed;
      if (heldKeys.has("w") || heldKeys.has("arrowup")) localAvatar.position.z -= speed;
      if (heldKeys.has("s") || heldKeys.has("arrowdown")) localAvatar.position.z += speed;
      localAvatar.position.x = THREE.MathUtils.clamp(localAvatar.position.x, -7.2, 7.2);
      localAvatar.position.z = THREE.MathUtils.clamp(localAvatar.position.z, -7.2, 7.2);
      localAvatar.rotation.y = Math.atan2(localAvatar.position.x - 3.8, localAvatar.position.z + 4.1);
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
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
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

  return <div className="three-scene-host three-world-scene" ref={host} role="application" aria-label="Ruang tunggu 3D. Gunakan tombol WASD atau panah untuk menggerakkan avatar.">
    {!supported && <div className="three-fallback">Perangkat ini belum mendukung tampilan 3D. Gunakan menu permainan di bawah.</div>}
    <div className="three-scene-caption"><span>GRISAN ISLAND</span><b>WASD / PANAH · DEKATI PORTAL BIRU + E</b></div>
  </div>;
}
