"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type RemoteKart = { playerId: string; lane: number; progress: number; gridPosition: number; boost: number };
type Props = {
  lane: number;
  roomRace?: boolean;
  remotePlayers?: RemoteKart[];
  localGridPosition?: number;
  boost: number;
  paused: boolean;
  stopped: boolean;
  finishGate: boolean;
  onHit?: () => void;
  onCoin?: () => void;
  onQuizGate?: (round: number) => void;
  onFinish?: () => void;
};

export default function ThreeRacingScene({
  lane, boost, paused, stopped, finishGate, roomRace = false, remotePlayers = [], localGridPosition = 1, onHit, onCoin, onQuizGate, onFinish,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);
  const values = useRef({ lane, boost, paused, stopped, finishGate, roomRace, remotePlayers, localGridPosition, onHit, onCoin, onQuizGate, onFinish });
  useEffect(() => {
    values.current = { ...values.current, lane, boost, paused, stopped, finishGate, roomRace, remotePlayers, localGridPosition, onHit, onCoin, onQuizGate, onFinish };
  }, [lane, boost, paused, stopped, finishGate, roomRace, remotePlayers, localGridPosition, onHit, onCoin, onQuizGate, onFinish]);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    } catch {
      setSupported(false);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#9bdcff");
    scene.fog = new THREE.Fog("#bcebdc", 38, 150);
    const camera = new THREE.PerspectiveCamera(58, 1, .1, 220);
    camera.position.set(0, 8.5, 13.5);
    camera.lookAt(0, 1, -9);
    const resize = () => {
      const w = mount.clientWidth || 1, h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < .8 ? 66 : 58;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    scene.add(new THREE.HemisphereLight("#f4fbff", "#456b45", 2));
    const sun = new THREE.DirectionalLight("#fff0c9", 2.2);
    sun.position.set(-8, 14, 9);
    scene.add(sun);

    const material = (color: string, roughness = .78) => new THREE.MeshStandardMaterial({ color, roughness });
    const grass = material("#64c879"), asphalt = material("#343e55"), line = material("#f7e8b1");
    const green = material("#45b86b"), yellow = material("#ffd34e"), red = material("#f16c65");
    // Three-lane circuit. Room races render every fresh remote participant as a kart; each player keeps a local driving view.
    const laneX = (index: number) => (index - 1) * 5.5;
    const blue = material("#3c9ee8"), dark = material("#26364b"), tire = material("#202a35");
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 1200), grass);
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, -.42, -570); scene.add(ground);
    const road = new THREE.Mesh(new THREE.BoxGeometry(20, .22, 1200), asphalt);
    road.position.set(0, -.27, -570); scene.add(road);
    for (const x of [-9.5, 9.5]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(.12, .035, 1200), line);
      stripe.position.set(x, -.13, -570); scene.add(stripe);
    }
    const marks: THREE.Mesh[] = [];
    for (let i = 0; i < 42; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(.12, .04, 1.5), line);
      m.position.set(-2.75, -.12, 4 - i * 4); scene.add(m); marks.push(m);
      const other = m.clone(); other.position.x = 2.75; scene.add(other); marks.push(other);
    }

    const makeKart = (bodyColor: THREE.Material, accent: THREE.Material) => {
      const root = new THREE.Group();
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.55, .38, 2.05), bodyColor);
      chassis.position.y = .55; root.add(chassis);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(1.2, .22, .6), accent);
      nose.position.set(0, .7, -1); root.add(nose);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(.75, .48, .7), dark);
      seat.position.set(0, .86, .2); root.add(seat);
      const head = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 10), material("#f0bd91"));
      head.position.set(0, 1.35, .08); root.add(head);
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(.38, 12, 10), accent);
      helmet.scale.y = .72; helmet.position.set(0, 1.55, .08); root.add(helmet);
      for (const x of [-.78, .78]) for (const z of [-.62, .68]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .2, 12), tire);
        wheel.rotation.z = Math.PI / 2; wheel.position.set(x, .34, z); root.add(wheel);
      }
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.45, .12, .25), accent);
      spoiler.position.set(0, .9, 1); root.add(spoiler);
      // Rounded bodywork, headlights, visor and visible driver details soften the toy-kart silhouette.
      const roundedBody = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), bodyColor);
      roundedBody.scale.set(.78, .22, 1.02); roundedBody.position.set(0, .68, -.08); root.add(roundedBody);
      const bumper = new THREE.Mesh(new THREE.TorusGeometry(.58, .09, 8, 20, Math.PI), accent);
      bumper.position.set(0, .49, -1.04); bumper.rotation.z = Math.PI; root.add(bumper);
      const glass = new THREE.Mesh(new THREE.SphereGeometry(.34, 16, 10), material("#bceeff", .22));
      glass.scale.set(1.35, .48, .28); glass.position.set(0, 1.02, -.12); root.add(glass);
      for (const x of [-.48, .48]) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 10), material("#fff2a8", .25));
        lamp.position.set(x, .66, -1.04); root.add(lamp);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), dark);
        eye.position.set(x * .42, 1.38, .36); root.add(eye);
      }
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.24, .34, 4, 8), accent);
      torso.position.set(0, 1.02, .18); root.add(torso);
      const visor = new THREE.Mesh(new THREE.SphereGeometry(.26, 16, 10), material("#26364b", .28));
      visor.scale.set(1.1, .38, .3); visor.position.set(0, 1.49, .36); root.add(visor);
      const helmetStripe = new THREE.Mesh(new THREE.BoxGeometry(.09, .28, .42), yellow);
      helmetStripe.position.set(0, 1.56, .08); root.add(helmetStripe);
      for (const x of [-.32, .32]) {
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .36, 3, 7), accent);
        arm.position.set(x, 1.0, -.1); arm.rotation.z = x * -.55; root.add(arm);
        const glove = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), tire);
        glove.position.set(x * .75, .85, -.48); root.add(glove);
      }
      const hubMaterial = material("#dce9f4", .35);
      for (const x of [-.9, .9]) for (const z of [-.62, .68]) {
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(.105, .105, .22, 12), hubMaterial);
        hub.rotation.z = Math.PI / 2; hub.position.set(x, .34, z); root.add(hub);
      }
      return root;
    };

    const remoteBodyGeometry = new THREE.BoxGeometry(1.35, .34, 1.65);
    const remoteNoseGeometry = new THREE.BoxGeometry(.95, .18, .48);
    const remoteWheelGeometry = new THREE.CylinderGeometry(.23, .23, .18, 8);
    const remoteAccent = material("#fff0c9"), remoteTire = material("#202a35"), remoteSeat = material("#26364b");
    const makeRemoteKart = (color: string) => {
      const root = new THREE.Group();
      const body = new THREE.Mesh(remoteBodyGeometry, material(color));
      body.position.y = .5; root.add(body);
      const nose = new THREE.Mesh(remoteNoseGeometry, remoteAccent);
      nose.position.set(0, .64, -.82); root.add(nose);
      const seat = new THREE.Mesh(new THREE.BoxGeometry(.62, .42, .55), remoteSeat);
      seat.position.set(0, .82, .12); root.add(seat);
      for (const x of [-.68, .68]) for (const z of [-.48, .55]) {
        const wheel = new THREE.Mesh(remoteWheelGeometry, remoteTire);
        wheel.rotation.z = Math.PI / 2; wheel.position.set(x, .27, z); root.add(wheel);
      }
      return root;
    };

    const player = makeKart(blue, yellow);
    player.position.set(0, 0, .8); scene.add(player);

    // Visible, lightweight boost feedback: twin exhaust flames and a cyan underglow.
    const boostFlames: THREE.Mesh[] = [];
    for (const x of [-.42, .42]) {
      const outer = new THREE.Mesh(
        new THREE.ConeGeometry(.2, .9, 8),
        new THREE.MeshBasicMaterial({ color: "#ff9d35", transparent: true, opacity: .92, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      outer.rotation.x = Math.PI / 2; outer.position.set(x, .46, 1.18); outer.visible = false;
      player.add(outer); boostFlames.push(outer);
      const inner = new THREE.Mesh(
        new THREE.ConeGeometry(.105, .62, 8),
        new THREE.MeshBasicMaterial({ color: "#8cecff", transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      inner.rotation.x = Math.PI / 2; inner.position.set(x, .46, 1.38); inner.visible = false;
      player.add(inner); boostFlames.push(inner);
    }
    const boostRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, .045, 6, 32),
      new THREE.MeshBasicMaterial({ color: "#68e5ff", transparent: true, opacity: .72, depthWrite: false }),
    );
    boostRing.rotation.x = Math.PI / 2; boostRing.position.y = .18; boostRing.visible = false; player.add(boostRing);

    const boostStreakMaterial = new THREE.MeshBasicMaterial({ color: "#d9f8ff", transparent: true, opacity: .62, depthWrite: false });
    const boostStreaks: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const streak = new THREE.Mesh(new THREE.BoxGeometry(.055, .035, 2.8), boostStreakMaterial);
      streak.position.set((i % 2 ? -1 : 1) * (6.2 + (i % 3) * .55), .08, -12 - Math.floor(i / 2) * 11);
      streak.visible = false; scene.add(streak); boostStreaks.push(streak);
    }
    const rivals = [
      { root: makeKart(red, material("#fff0e6")), z: 4.5, lane: 0, targetLane: 0, lives: 3, stunUntil: 0, eliminated: false, pace: 0.42 },
      { root: makeKart(green, material("#e9ffb8")), z: 7.5, lane: 2, targetLane: 2, lives: 3, stunUntil: 0, eliminated: false, pace: 0.62 },
    ];
    rivals.forEach(r => { r.root.scale.setScalar(.86); r.root.position.z = r.z; scene.add(r.root); });
    const remoteKarts = new Map<string, THREE.Group>();

    const scenery: THREE.Group[] = [];
    for (let i = 0; i < 22; i++) {
      for (const side of [-1, 1]) {
        const tree = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.18, .25, 1.5, 7), material("#8b5b3d"));
        trunk.position.y = .35; tree.add(trunk);
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 0), material(i % 2 ? "#269b58" : "#43b96a"));
        crown.position.y = 1.65; tree.add(crown);
        tree.position.set(side * (12 + (i % 3)), -.3, -i * 12 - 8); scene.add(tree); scenery.push(tree);
      }
    }

    const obstacles: { mesh: THREE.Group; lane: number; hit: boolean; rivalHits: Set<number> }[] = [];
    // Keep a clear approach/departure zone around each quiz gate (-82 every 250 units).
    const obstacleStartZ = [-30, -55, -115, -140, -165, -190, -215, -240, -265];
    for (let i = 0; i < obstacleStartZ.length; i++) {
      const group = new THREE.Group();
      const block = new THREE.Mesh(new THREE.DodecahedronGeometry(.72, 0), material(i % 2 ? "#e77b52" : "#8994a1"));
      block.position.y = .45; group.add(block);
      const glow = new THREE.Mesh(new THREE.TorusGeometry(.85, .07, 6, 16), yellow);
      glow.rotation.x = Math.PI / 2; glow.position.y = .12; group.add(glow);
      const laneIndex = (i * 2 + 1) % 3;
      group.position.set(laneX(laneIndex), -.12, obstacleStartZ[i]);
      scene.add(group); obstacles.push({ mesh: group, lane: laneIndex, hit: false, rivalHits: new Set<number>() });
    }

    const coins: THREE.Mesh[] = [];
    for (let i = 0; i < 24; i++) {
      const coin = new THREE.Mesh(new THREE.TorusGeometry(.32, .12, 8, 14), yellow);
      coin.position.set(laneX(i % 3), .95, -13 - i * 8.5);
      scene.add(coin); coins.push(coin);
    }

    const gates: { group: THREE.Group; round: number; fired: boolean }[] = [];
    for (let round = 1; round <= 5; round++) {
      const gate = new THREE.Group();
      const postMaterial = material("#6b5bd2");
      for (const x of [-9.2, 9.2]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(.7, 5, .7), postMaterial);
        post.position.set(x, 2.5, 0); gate.add(post);
      }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(19, .85, .85), yellow);
      beam.position.y = 4.7; gate.add(beam);
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(6.2, .12, 8, 32), material("#65e4ff", .35));
      hoop.position.y = 2.35; gate.add(hoop);
      gate.position.set(0, -.1, -82 - (round - 1) * 250);
      scene.add(gate); gates.push({ group: gate, round, fired: false });
    }

    const finish = new THREE.Group();
    for (const x of [-9.3, 9.3]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(.8, 6, .8), yellow);
      post.position.set(x, 3, 0); finish.add(post);
    }
    const bannerCanvas = document.createElement("canvas");
    bannerCanvas.width = 512; bannerCanvas.height = 128;
    const ctx = bannerCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffd34e"; ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = "#26364b"; ctx.font = "bold 48px sans-serif"; ctx.textAlign = "center";
      ctx.textBaseline = "middle"; ctx.fillText("GRISAN CIRCUIT", 256, 64);
    }
    const banner = new THREE.Mesh(new THREE.BoxGeometry(18.5, 1.7, .35), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bannerCanvas) }));
    banner.position.y = 5; finish.add(banner);
    finish.position.set(0, -.1, -85); finish.visible = false; scene.add(finish);

    const clock = new THREE.Clock();
    let raf = 0, elapsed = 0, playerX = 0, finishStarted = false, finishDone = false;
    let obstacleHitUntil = 0, rivalBumpUntil = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), .04);
      if (!values.current.paused && !values.current.stopped) {
        elapsed += dt;
        const boosting = values.current.boost >= 100;
        const speed = 18 + (boosting ? 10 : 0);
        const normalFov = mount.clientWidth / Math.max(1, mount.clientHeight) < .8 ? 66 : 58;
        camera.fov = THREE.MathUtils.lerp(camera.fov, normalFov + (boosting ? 8 : 0), Math.min(1, dt * 4));
        camera.updateProjectionMatrix();
        boostFlames.forEach((flame, index) => {
          flame.visible = boosting;
          flame.scale.y = boosting ? .78 + Math.sin(elapsed * 34 + index * 1.7) * .22 : .01;
        });
        boostRing.visible = boosting;
        boostRing.rotation.z += dt * (boosting ? 3.8 : 0);
        boostStreaks.forEach((streak) => {
          streak.visible = boosting;
          if (boosting) {
            streak.position.z += dt * (speed + 24);
            if (streak.position.z > 5) streak.position.z = -66;
          }
        });
        playerX = THREE.MathUtils.lerp(playerX, laneX(values.current.lane), Math.min(1, dt * 8));
        player.position.x = playerX;
        player.rotation.z = (laneX(values.current.lane) - playerX) * -.035;
        player.position.y = .025 + Math.sin(elapsed * 10) * .025;
        player.children.forEach((part, i) => { if (i >= 5 && i <= 8) part.rotation.x = elapsed * 8; });
        marks.forEach(m => { m.position.z += dt * speed; if (m.position.z > 5) m.position.z -= 168; });
        scenery.forEach(tree => { tree.position.z += dt * speed * .82; if (tree.position.z > 12) tree.position.z -= 264; });
        obstacles.forEach(item => {
          item.mesh.position.z += dt * speed;
          if (!item.hit && elapsed >= obstacleHitUntil && Math.abs(item.mesh.position.z - player.position.z) < 1.65 && Math.abs(playerX - laneX(item.lane)) < 1.55) {
            item.hit = true; obstacleHitUntil = elapsed + 1.2; values.current.onHit?.();
          }
          if (item.mesh.position.z > 5) {
            item.mesh.position.z -= 250;
            item.lane = (item.lane + 1 + Math.floor(elapsed) % 2) % 3;
            item.mesh.position.x = laneX(item.lane); item.hit = false; item.rivalHits.clear();
          }
        });
        coins.forEach(coin => {
          coin.position.z += dt * speed; coin.rotation.y += dt * 3;
          if (Math.abs(coin.position.z - player.position.z) < 1.6 && Math.abs(coin.position.x - playerX) < 1.7) {
            coin.position.z -= 205; values.current.onCoin?.();
          } else if (coin.position.z > 5) coin.position.z -= 205;
        });
        gates.forEach(gate => {
          gate.group.position.z += dt * speed;
          if (!gate.fired && gate.group.position.z >= -.5) {
            gate.fired = true; values.current.onQuizGate?.(gate.round);
          }
          if (gate.fired && gate.group.position.z > 20) gate.group.visible = false;
        });
        rivals.forEach(rival => { rival.root.visible = !values.current.roomRace; });
        const activeRemoteIds = new Set((values.current.remotePlayers || []).map(remote => remote.playerId));
        for (const remote of values.current.remotePlayers || []) {
          let kart = remoteKarts.get(remote.playerId);
          if (!kart) {
            const palette = ["#f16c65", "#45b86b", "#9b79e8", "#f29a38", "#e85c9c", "#26a6a1"];
            const colorIndex = Math.abs(remote.playerId.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)) % palette.length;
            kart = makeRemoteKart(palette[colorIndex]);
            kart.scale.setScalar(.82);
            scene.add(kart);
            remoteKarts.set(remote.playerId, kart);
          }
          const targetX = laneX(remote.lane);
          const gridOffset = (remote.gridPosition - (values.current.localGridPosition || 1)) * 2.35;
          const progressOffset = (elapsed - remote.progress) * 18;
          kart.position.x = THREE.MathUtils.lerp(kart.position.x, targetX, Math.min(1, dt * 9));
          kart.position.z = THREE.MathUtils.lerp(kart.position.z, THREE.MathUtils.clamp(gridOffset + progressOffset, -70, 70), Math.min(1, dt * 5));
          kart.position.y = .02 + Math.sin(elapsed * 9 + remote.gridPosition) * .02;
          kart.visible = true;
        }
        for (const [playerId, kart] of remoteKarts) {
          if (!activeRemoteIds.has(playerId)) kart.visible = false;
        }
        rivals.forEach((rival, index) => {
          if (values.current.roomRace || rival.eliminated) return;
          const danger = obstacles.find(item => {
            const gap = item.mesh.position.z - rival.root.position.z;
            return item.lane === rival.lane && gap > -13 && gap < -1;
          });
          if (danger) {
            const safeLanes = [0, 1, 2].filter(candidate => !obstacles.some(item => {
              const gap = item.mesh.position.z - rival.root.position.z;
              return item.lane === candidate && gap > -12 && gap < 5;
            }));
            if (safeLanes.length) {
              rival.targetLane = safeLanes.reduce((best, candidate) =>
                Math.abs(candidate - rival.lane) < Math.abs(best - rival.lane) ? candidate : best, safeLanes[0]);
            }
          } else {
            rival.targetLane = rival.lane;
          }
          const rivalX = laneX(rival.targetLane);
          rival.root.position.x = THREE.MathUtils.lerp(rival.root.position.x, rivalX, Math.min(1, dt * 3.2));
          if (Math.abs(rival.root.position.x - rivalX) < .12) rival.lane = rival.targetLane;
          obstacles.forEach(item => {
            const gap = item.mesh.position.z - rival.root.position.z;
            if (!item.rivalHits.has(index) && Math.abs(gap) < 1.65 && Math.abs(rival.root.position.x - laneX(item.lane)) < 1.55) {
              item.rivalHits.add(index);
              rival.lives -= 1;
              rival.stunUntil = elapsed + 1.35;
              rival.targetLane = (rival.lane + 1 + index) % 3;
              if (rival.lives <= 0) { rival.eliminated = true; rival.root.visible = false; }
            }
          });
          // Kecepatan AI mengikuti model pemain; koreksi posisi dibatasi agar tidak teleport atau kabur jauh.
          const rubberBand = THREE.MathUtils.clamp(rival.root.position.z * .018, -1.15, 1.15);
          const variation = Math.sin(elapsed * .55 + index * 2.1) * .35 + rival.pace;
          const rivalSpeed = elapsed < rival.stunUntil ? 13.5 : Math.max(14, speed + rubberBand + variation);
          rival.root.position.z += dt * (speed - rivalSpeed);
          const kartGap = Math.abs(rival.root.position.z - player.position.z);
          const sideGap = Math.abs(rival.root.position.x - playerX);
          if (elapsed >= rivalBumpUntil && kartGap < 1.9 && sideGap < 1.8) {
            // Rival contact is cosmetic only: the player who gets bumped never loses a life.
            rivalBumpUntil = elapsed + .85;
            rival.stunUntil = elapsed + 1.15;
            rival.root.position.z += 2.1;
            rival.targetLane = (rival.lane + (index === 0 ? 1 : 2)) % 3;
            rival.root.rotation.z = index === 0 ? .2 : -.2;
          }
          rival.root.rotation.y = Math.sin(elapsed * 1.4 + index) * .035;
          rival.root.rotation.z = THREE.MathUtils.lerp(rival.root.rotation.z, 0, Math.min(1, dt * 2.5));
        });
        if (values.current.finishGate && !finishStarted) {
          finishStarted = true; finish.visible = true;
        }
        if (finishStarted && !finishDone) {
          finish.position.z += dt * speed;
          if (finish.position.z > 1) {
            finishDone = true; values.current.onFinish?.();
          }
        }
      }
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(raf); observer.disconnect();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(m => m.dispose());
        }
      });
      renderer.dispose(); renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className="three-scene-host three-racing-scene buto-three-scene" role="img" aria-label={roomRace ? "Balapan kart bersama pemain room, rintangan, koin, dan gerbang kuis" : "Balapan kart tiga lajur dengan dua rival, rintangan, koin, dan gerbang kuis"}>
      {!supported && <div className="three-fallback">Tampilan 3D tidak tersedia di perangkat ini.</div>}
      <div className="three-scene-caption"><span>GRISAN CIRCUIT · WORLD 01</span><b>LET'S RACE!</b><span className="three-boost-label">BOOST {boost}%</span></div>
    </div>
  );
}
