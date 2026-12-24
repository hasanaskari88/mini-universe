"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildAvatarModel, DEFAULT_AVATAR_CONFIG } from "../../components/avatar-model";
import type { MissionState } from "../../../lib/games/misi-pulau-core.mjs";

type Direction = "up" | "down" | "left" | "right";
type Props = { state: MissionState; playerName: string; onMove: (direction: Direction) => void; disabled?: boolean };

const CELL = 2.35;
const worldPoint = (x: number, y: number) => ({ x: (x - 2.5) * CELL, z: (y - 2.5) * CELL });

export default function MisiPulauWorld({ state, playerName, onMove, disabled = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const stateRef = useRef(state);
  const moveRef = useRef(onMove);
  const disabledRef = useRef(disabled);
  const [supported, setSupported] = useState(true);
  stateRef.current = state;
  moveRef.current = onMove;
  disabledRef.current = disabled;

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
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
    scene.background = new THREE.Color("#9bdfff");
    scene.fog = new THREE.Fog("#bdeaff", 28, 58);
    const camera = new THREE.PerspectiveCamera(43, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(9.5, 13.5, 15.5);
    camera.lookAt(0, 1, 0);
    scene.add(new THREE.HemisphereLight("#eafaff", "#497d62", 2.25));
    const sun = new THREE.DirectionalLight("#fff0cf", 2.3);
    sun.position.set(-9, 17, 10);
    scene.add(sun);

    const material = (color: string, roughness = 0.86) => new THREE.MeshStandardMaterial({ color, roughness });
    const sand = material("#f5d59a");
    const grass = material("#70d58b");
    const grassLight = material("#a1e7a2");
    const wood = material("#956346");
    const leaf = material("#39b879");
    const leafLight = material("#76df91");
    const stone = material("#8da4b1");

    const ocean = new THREE.Mesh(new THREE.CircleGeometry(34, 64), material("#59c7dc"));
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -1.45;
    scene.add(ocean);
    const islandBase = new THREE.Mesh(new THREE.CylinderGeometry(10.9, 11.6, 1.7, 64), sand);
    islandBase.position.y = -0.05;
    scene.add(islandBase);
    const islandTop = new THREE.Mesh(new THREE.CylinderGeometry(10.55, 10.55, 0.55, 64), grass);
    islandTop.position.y = 0.92;
    scene.add(islandTop);
    const innerRing = new THREE.Mesh(new THREE.CylinderGeometry(9.9, 9.9, 0.08, 64), grassLight);
    innerRing.position.y = 1.235;
    scene.add(innerRing);

    const decor = new THREE.Group();
    scene.add(decor);
    const tree = (x: number, z: number, scale = 1) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.16 * scale, .24 * scale, 1.15 * scale, 7), wood);
      trunk.position.set(x, 1.8 * scale, z);
      decor.add(trunk);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(.95 * scale, 2.1 * scale, 7), leaf);
      crown.position.set(x, 2.95 * scale, z);
      decor.add(crown);
      const puff = new THREE.Mesh(new THREE.SphereGeometry(.65 * scale, 9, 8), leafLight);
      puff.position.set(x + .18 * scale, 3.35 * scale, z - .12 * scale);
      decor.add(puff);
    };
    tree(-8.3, -5.7, 1.05); tree(8.2, -5.8, .95); tree(-8.2, 5.8, .9); tree(8.1, 5.9, 1.0);
    for (const [x, z] of [[-9, 0], [9, 0], [0, -9], [0, 9]] as const) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.55, 0), stone);
      rock.position.set(x, 1.5, z);
      rock.scale.set(1.2, .8, 1);
      decor.add(rock);
    }

    const mapGroup = new THREE.Group();
    scene.add(mapGroup);
    const avatar = buildAvatarModel({ ...DEFAULT_AVATAR_CONFIG, shirtColor: "#ff875f", hairColor: "#49352e", accessory: "cap", accessoryColor: "#ffd45c" }, 0);
    avatar.scale.setScalar(1.08);
    scene.add(avatar);

    const clearMap = () => {
      while (mapGroup.children.length) {
        const child = mapGroup.children[0];
        mapGroup.remove(child);
        child.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((entry) => entry.dispose());
          }
        });
      }
    };
    const buildMap = (current: MissionState) => {
      clearMap();
      const walls = new Set(current.walls.map(([x, y]) => x + ":" + y));
      // Continuous terrain: the 6×6 logical grid is no longer drawn as a visible board.
      // Navigation remains turn-based; the optional HUD minimap shows the logical map.
      for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
        const point = worldPoint(x, y);
        if (walls.has(x + ":" + y)) {
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.17, .24, .95, 7), material("#956346"));
          trunk.position.set(point.x, 1.83, point.z);
          mapGroup.add(trunk);
          const crown = new THREE.Mesh(new THREE.ConeGeometry(.83, 1.7, 7), material("#39b879"));
          crown.position.set(point.x, 2.9, point.z);
          mapGroup.add(crown);
          const crownTop = new THREE.Mesh(new THREE.SphereGeometry(.52, 8, 7), material("#76df91"));
          crownTop.position.set(point.x + .12, 3.25, point.z - .1);
          mapGroup.add(crownTop);
        }
      }
      for (const item of current.artifacts) {
        if (item.collected) continue;
        const point = worldPoint(item.x, item.y);
        const colors: Record<string, string> = { bintang: "#ffd05b", kompas: "#54b9f4", mutiara: "#a78bfa" };
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.48, 0), material(colors[item.id] ?? "#ffd05b", .42));
        gem.position.set(point.x, 2.15, point.z);
        mapGroup.add(gem);
        const halo = new THREE.Mesh(new THREE.TorusGeometry(.68, .07, 8, 24), material("#ffd05b", .42));
        halo.position.set(point.x, 2.05, point.z);
        halo.rotation.x = Math.PI / 2;
        mapGroup.add(halo);
      }
      const gatePoints = [{ x: 0, y: 2, id: "gerbang-1" }, { x: 2, y: 0, id: "gerbang-2" }, { x: 5, y: 3, id: "gerbang-3" }];
      for (const gate of gatePoints) {
        const point = worldPoint(gate.x, gate.y);
        const opened = current.openedGates.includes(gate.id);
        const pillarMaterial = material(opened ? "#ffd05b" : "#3b5c77");
        for (const offset of [-.62, .62]) {
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, 1.8, 8), pillarMaterial);
          pillar.position.set(point.x + offset, 2.18, point.z);
          mapGroup.add(pillar);
        }
        const arch = new THREE.Mesh(new THREE.TorusGeometry(.62, .13, 10, 24, Math.PI), material(opened ? "#ffd05b" : "#a78bfa", .38));
        arch.position.set(point.x, 2.95, point.z);
        arch.rotation.z = Math.PI;
        mapGroup.add(arch);
      }
      const exit = worldPoint(2, 2);
      const platform = new THREE.Mesh(new THREE.CylinderGeometry(.9, 1.05, .22, 24), material("#3b5c77"));
      platform.position.set(exit.x, 1.48, exit.z);
      mapGroup.add(platform);
      const portal = new THREE.Mesh(new THREE.TorusGeometry(.66, .12, 10, 28), material("#54b9f4", .38));
      portal.position.set(exit.x, 2.65, exit.z);
      mapGroup.add(portal);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(.55, 24), new THREE.MeshBasicMaterial({ color: "#a9edff", transparent: true, opacity: .45, side: THREE.DoubleSide }));
      glow.position.set(exit.x, 2.65, exit.z);
      mapGroup.add(glow);
    };

    let lastSeq = -1;
    const targetPosition = new THREE.Vector3();
    const cameraTarget = new THREE.Vector3();
    const lookTarget = new THREE.Vector3();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    const directionForKey: Record<string, Direction> = {
      arrowup: "up", w: "up", arrowdown: "down", s: "down",
      arrowleft: "left", a: "left", arrowright: "right", d: "right",
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input,textarea,select,button,[contenteditable=true]")) return;
      const direction = directionForKey[event.key.toLowerCase()];
      if (!direction || disabledRef.current || event.repeat) return;
      event.preventDefault();
      moveRef.current(direction);
    };
    window.addEventListener("keydown", onKeyDown);
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const current = stateRef.current;
      if (current.seq !== lastSeq) {
        buildMap(current);
        lastSeq = current.seq;
      }
      const position = worldPoint(current.position.x, current.position.y);
      avatar.position.lerp(targetPosition.set(position.x, 1.42, position.z), .16);
      cameraTarget.set(avatar.position.x + 9.5, avatar.position.y + 12.5, avatar.position.z + 13);
      camera.position.lerp(cameraTarget, .055);
      camera.lookAt(lookTarget.set(avatar.position.x, 1.1, avatar.position.z));
      if (!reducedMotion) {
        const t = clock.getElapsedTime();
        avatar.position.y += Math.sin(t * 2.8) * .055;
        avatar.rotation.y = Math.sin(t * .5) * .12;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((entry) => entry.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="misi-pulau-world-wrap">
      <div className="misi-pulau-world" ref={host} role="application" aria-label="Dunia Misi Pulau 3D. Gunakan WASD atau tombol panah untuk berjalan.">
        {!supported ? <div className="misi-pulau-world-fallback">Perangkat ini tidak mendukung WebGL. Gunakan tombol arah di panel kontrol.</div> : null}
        <div className="misi-pulau-world-caption"><span>🏝️ MISI PULAU</span><b>{playerName || "PENJELAJAH"} · WASD / PANAH</b></div>
      </div>
    </div>
  );
}
