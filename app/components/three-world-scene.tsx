"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type AvatarConfig = { skinColor:string; hairStyle:string; hairColor:string; eyeColor:string; shirtColor:string; pantsColor:string; shoeColor:string; accessory:string };
type LoungePlayer = { display_name: string; avatar_key: string; avatar_config?: AvatarConfig };

export default function ThreeWorldScene({ players = [], localAvatarKey = "explorer-01", localAvatarConfig, onEnter }: { players?: LoungePlayer[]; localAvatarKey?: string; localAvatarConfig?: AvatarConfig; onEnter?: () => void }) {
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

    // Avatar 3D memakai avatar_key yang sama dengan profil; bentuk dan aksesori ikut berubah.
    const avatarLayer = new THREE.Group();
    scene.add(avatarLayer);
    const avatarColors: Record<string, { shirt: string; hair: string; accent: string; style: string }> = {
      "explorer-01": { shirt: "#ff875f", hair: "#49352e", accent: "#ffd45c", style: "cap" },
      "comet-02": { shirt: "#4f9cff", hair: "#49352e", accent: "#b7e7ff", style: "comet" },
      "leaf-03": { shirt: "#39bd83", hair: "#315b48", accent: "#a8f06b", style: "leaf" },
      "star-04": { shirt: "#a27aff", hair: "#40365f", accent: "#ffe16b", style: "star" },
    };
    const makeExplorer = (key: string, index: number, config?: AvatarConfig) => {
      const palette = avatarColors[key] || avatarColors["explorer-01"];
      const avatar = new THREE.Group();
      const skin = mat(config?.skinColor ?? "#f5c49e"), shirt = mat(config?.shirtColor ?? palette.shirt, 0.62);
      const trim = mat(palette.accent, 0.48), hairMat = mat(config?.hairColor ?? palette.hair);
      const pants = mat(config?.pantsColor ?? "#344b70"), shoe = mat(config?.shoeColor ?? "#f7f8ff", 0.5);
      const eyeMaterial = mat(config?.eyeColor ?? "#3b5273");
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.39, 0.55, 5, 10), shirt);
      torso.position.y = 1.04; torso.scale.set(1, 1.02, 0.72); avatar.add(torso);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 7, 16), trim);
      collar.rotation.x = Math.PI / 2; collar.position.set(0, 1.43, 0.02); avatar.add(collar);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 20, 16), skin);
      head.position.y = 1.78; avatar.add(head);
      const hairGeometry = config?.hairStyle === "spiky" ? new THREE.ConeGeometry(0.43, 0.72, 8) : new THREE.SphereGeometry(0.405, 18, 12);
      const hair = new THREE.Mesh(hairGeometry, hairMat);
      hair.scale.set(1.02, config?.hairStyle === "spiky" ? 0.85 : config?.hairStyle === "curly" ? 0.68 : 0.5, 1.02);
      hair.position.set(0, config?.hairStyle === "spiky" ? 2.18 : 2.04, -0.015); avatar.add(hair);
      if (config?.hairStyle === "long") { const backHair = new THREE.Mesh(new THREE.CapsuleGeometry(0.16,0.42,4,8),hairMat); backHair.position.set(0,1.72,-0.28); avatar.add(backHair); }
      if (config?.hairStyle === "curly") for (const x of [-0.24,0,0.24]) { const curl=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),hairMat); curl.position.set(x,2.12,0.02); avatar.add(curl); }
      for (const x of [-0.145, 0.145]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), eyeMaterial);
        eye.position.set(x, 1.81, 0.355); avatar.add(eye);
        const brow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.025, 0.035), hairMat);
        brow.position.set(x, 1.91, 0.35); avatar.add(brow);
      }
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), skin);
      nose.position.set(0, 1.72, 0.38); avatar.add(nose);
      const smile = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 6, 14, Math.PI), dark);
      smile.position.set(0, 1.67, 0.36); smile.rotation.z = Math.PI; avatar.add(smile);
      const accessory = config?.accessory ?? palette.style;
      if (accessory === "cap") {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.43, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), trim);
        cap.position.set(0, 2.08, 0); avatar.add(cap);
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.07, 20), trim);
        brim.scale.set(1, 1, 0.65); brim.position.set(0, 2.04, 0.12); avatar.add(brim);
      } else if (accessory === "comet") {
        const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 7, 24), trim);
        orbit.position.y = 2.0; orbit.rotation.x = 0.45; avatar.add(orbit);
        const star = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), trim);
        star.position.set(0.42, 2.22, 0); avatar.add(star);
      } else if (accessory === "leaf") {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), trim);
        leaf.scale.set(0.55, 1.5, 0.35); leaf.position.set(0.2, 2.25, 0); leaf.rotation.z = -0.55; avatar.add(leaf);
      } else if (accessory === "star") {
        const star = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 0), trim);
        star.position.set(0, 2.35, 0); avatar.add(star);
      }
      const arms: THREE.Group[] = [];
      const legs: THREE.Group[] = [];
      for (const side of [-1, 1]) {
        const arm = new THREE.Group();
        arm.position.set(side * 0.38, 1.32, 0);
        const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.43, 4, 8), shirt);
        sleeve.rotation.z = side * -0.2; sleeve.position.y = -0.22; arm.add(sleeve);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), skin);
        hand.position.set(side * 0.035, -0.52, 0.02); arm.add(hand);
        avatar.add(arm); arms.push(arm);
        const leg = new THREE.Group();
        leg.position.set(side * 0.19, 0.48, 0);
        const trouser = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.42, 4, 8), pants);
        trouser.position.y = -0.19; leg.add(trouser);
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.42), shoe);
        foot.position.set(0, -0.48, 0.09); leg.add(foot);
        avatar.add(leg); legs.push(leg);
      }
      avatar.userData.bobOffset = index * 0.7;
      avatar.userData.arms = arms;
      avatar.userData.legs = legs;
      return avatar;
    };
    function syncLoungeAvatars() {
      const current = playersRef.current;
      const signature = current.map((p) => p.display_name + ":" + p.avatar_key + ":" + JSON.stringify(p.avatar_config ?? null)).join("|");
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
        const avatar = makeExplorer(participant.avatar_key, index, participant.avatar_config);
        const angle = (index / Math.max(1, Math.min(current.length, 12))) * Math.PI * 2;
        avatar.position.set(Math.cos(angle) * 2.65, 1.22, Math.sin(angle) * 2.05);
        avatarLayer.add(avatar);
      });
    }

    // Karakter lokal memakai model 3D yang sama dengan pemain lain.
    const localAvatar = makeExplorer(localAvatarKey, 0, localAvatarConfig);
    localAvatar.position.set(0, 1.22, 4.8);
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
      let moveX = 0;
      let moveZ = 0;
      if (heldKeys.has("a") || heldKeys.has("arrowleft")) moveX -= 1;
      if (heldKeys.has("d") || heldKeys.has("arrowright")) moveX += 1;
      if (heldKeys.has("w") || heldKeys.has("arrowup")) moveZ -= 1;
      if (heldKeys.has("s") || heldKeys.has("arrowdown")) moveZ += 1;
      const moving = moveX !== 0 || moveZ !== 0;
      if (moving) {
        const length = Math.hypot(moveX, moveZ);
        moveX /= length;
        moveZ /= length;
        localAvatar.position.x += moveX * speed;
        localAvatar.position.z += moveZ * speed;
        // Model menghadap sumbu +Z; putar ke vektor gerak agar tidak tampak berjalan mundur.
        const targetRotation = Math.atan2(moveX, moveZ);
        const turnDelta = Math.atan2(
          Math.sin(targetRotation - localAvatar.rotation.y),
          Math.cos(targetRotation - localAvatar.rotation.y),
        );
        localAvatar.rotation.y += turnDelta * 0.24;
      }
      localAvatar.position.x = THREE.MathUtils.clamp(localAvatar.position.x, -7.2, 7.2);
      localAvatar.position.z = THREE.MathUtils.clamp(localAvatar.position.z, -7.2, 7.2);
      if (!reducedMotion) {
        avatarLayer.children.forEach((avatar) => {
          const phase = t * 2.8 + Number(avatar.userData.bobOffset || 0);
          avatar.position.y = 1.22 + Math.sin(phase) * 0.055;
          const arms = avatar.userData.arms as THREE.Group[] | undefined;
          arms?.forEach((arm, index) => { arm.rotation.x = Math.sin(phase + index * Math.PI) * 0.16; });
        });
        const localArms = localAvatar.userData.arms as THREE.Group[] | undefined;
        const localLegs = localAvatar.userData.legs as THREE.Group[] | undefined;
        localArms?.forEach((arm, index) => {
          arm.rotation.x = moving ? Math.sin(t * 11 + index * Math.PI) * 0.55 : Math.sin(t * 1.8 + index) * 0.05;
        });
        localLegs?.forEach((leg, index) => {
          leg.rotation.x = moving ? Math.sin(t * 11 + index * Math.PI + Math.PI) * 0.48 : 0;
        });
        localAvatar.position.y = 1.22 + (moving ? Math.abs(Math.sin(t * 11)) * 0.07 : Math.sin(t * 2) * 0.025);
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
