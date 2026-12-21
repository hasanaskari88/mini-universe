"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeRacingScene({ boost = 0 }: { boost?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);
  const boostRef = useRef(boost);
  useEffect(() => { boostRef.current = boost; }, [boost]);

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
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#9bdcff");
    scene.fog = new THREE.Fog("#9bdcff", 28, 75);
    const camera = new THREE.PerspectiveCamera(48, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 12, 17);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight("#f2fbff", "#4c7650", 2));
    const sun = new THREE.DirectionalLight("#fff0c5", 2.3);
    sun.position.set(-8, 16, 9); scene.add(sun);

    const material = (color: string, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness });
    const green = material("#65c985");
    const road = material("#46546d");
    const line = material("#fff2b8");
    const border = material("#f7f9ff");
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), green);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.5; scene.add(ground);

    const track = new THREE.Mesh(new THREE.RingGeometry(5.5, 8.1, 96), road);
    track.rotation.x = -Math.PI / 2; track.position.y = -0.12; scene.add(track);
    const innerEdge = new THREE.Mesh(new THREE.TorusGeometry(5.48, 0.13, 8, 96), border);
    innerEdge.rotation.x = Math.PI / 2; innerEdge.position.y = 0.02; scene.add(innerEdge);
    const outerEdge = new THREE.Mesh(new THREE.TorusGeometry(8.12, 0.16, 8, 96), border);
    outerEdge.rotation.x = Math.PI / 2; outerEdge.position.y = 0.02; scene.add(outerEdge);
    const centerIsland = new THREE.Mesh(new THREE.CircleGeometry(5.35, 64), material("#9be18e"));
    centerIsland.rotation.x = -Math.PI / 2; centerIsland.position.y = -0.02; scene.add(centerIsland);

    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.025, 0.65), line);
      dash.position.set(Math.cos(a) * 6.82, 0.015, Math.sin(a) * 6.82);
      dash.rotation.y = -a;
      scene.add(dash);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.2, 7), material("#9c6845"));
      trunk.position.set(Math.cos(a) * 11, 0.1, Math.sin(a) * 11);
      scene.add(trunk);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.0, 7), material(i % 2 ? "#3dbb79" : "#6bd68a"));
      crown.position.set(Math.cos(a) * 11, 1.65, Math.sin(a) * 11);
      scene.add(crown);
    }

    const kart = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.38, 1.85), material("#ff7e59", 0.4));
    chassis.position.y = 0.55; kart.add(chassis);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.2, 0.5), material("#ffd45c", 0.35));
    nose.position.set(0, 0.72, -0.83); kart.add(nose);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.46, 0.55), material("#33415f"));
    seat.position.set(0, 0.88, 0.25); kart.add(seat);
    const driver = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), material("#f4c7a1"));
    driver.position.set(0, 1.25, 0.18); kart.add(driver);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), material("#4e8df5", 0.3));
    helmet.position.set(0, 1.34, 0.18); kart.add(helmet);
    const wheels: THREE.Mesh[] = [];
    for (const x of [-0.68, 0.68]) for (const z of [-0.58, 0.62]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 12), material("#26344b"));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.36, z);
      kart.add(wheel); wheels.push(wheel);
    }
    const glow = new THREE.PointLight("#72d8ff", 0, 5);
    glow.position.set(0, 0.6, 1.25); kart.add(glow);
    scene.add(kart);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    kart.position.set(Math.cos(progress) * 6.82, 0, Math.sin(progress) * 6.82);
    kart.rotation.y = Math.PI - progress;
    const clock = new THREE.Clock();
    let raf = 0;
    let progress = Math.PI * 0.52;
    const resize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    const observer = new ResizeObserver(resize); observer.observe(mount);
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.04);
      const power = boostRef.current;
      if (!reducedMotion) {
        progress += delta * (0.24 + power / 150);
        const radius = 6.82;
        kart.position.set(Math.cos(progress) * radius, 0, Math.sin(progress) * radius);
        kart.rotation.y = Math.PI - progress;
        wheels.forEach((wheel) => { wheel.rotation.x += delta * (5 + power / 7); });
        kart.position.y = 0.035 + Math.sin(clock.elapsedTime * 8) * 0.025;
        glow.intensity = power > 0 ? 0.5 + power / 18 : 0;
        camera.position.x = Math.sin(progress) * 0.5;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((item) => item.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-scene-host three-racing-scene" ref={host} role="img" aria-label="Lintasan balap 3D dengan kendaraan kart yang bergerak dan efek boost">
    {!supported && <div className="three-fallback">Tampilan 3D tidak didukung perangkat ini. Permainan tetap dapat dimainkan melalui soal di bawah.</div>}
    <div className="three-scene-caption"><span>WORLD 01</span><b>GREEN VALLEY CIRCUIT</b><span className="three-boost-label">BOOST {boost}%</span></div>
  </div>;
}
