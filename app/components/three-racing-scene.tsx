"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeRacingScene({ boost = 0, lane = 1 }: { boost?: number; lane?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);
  const boostRef = useRef(boost);
  const laneRef = useRef(lane);
  useEffect(() => { boostRef.current = boost; }, [boost]);
  useEffect(() => { laneRef.current = lane; }, [lane]);

  useEffect(() => {
    const mount = host.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" }); }
    catch { setSupported(false); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#a8e6ff");
    scene.fog = new THREE.FogExp2("#b9e9d4", 0.018);
    const camera = new THREE.PerspectiveCamera(52, mount.clientWidth / mount.clientHeight, 0.1, 90);
    camera.position.set(0, 6.2, 11.5);
    camera.lookAt(0, 1.15, -3);
    scene.add(new THREE.HemisphereLight("#f5fbff", "#496f42", 2.1));
    const sun = new THREE.DirectionalLight("#fff1cb", 2.3);
    sun.position.set(-7, 13, 8); scene.add(sun);
    const mat = (color: string, roughness = 0.82) => new THREE.MeshStandardMaterial({ color, roughness });
    const dirt = mat("#b77c4c"), grass = mat("#65c879"), wood = mat("#8c5938");
    const leafA = mat("#269b58"), leafB = mat("#48bd6c"), leafC = mat("#83d86d");
    const gold = mat("#ffd34e", 0.35), stone = mat("#777d80"), thorn = mat("#d94e57");
    const skin = mat("#f0bd91"), shirt = mat("#3f8ce8"), pants = mat("#33446d");
    const green = mat("#39ad58"), greenLight = mat("#65cf70"), darkGreen = mat("#176c43");
    const white = mat("#fff9e9"), black = mat("#263044"), pink = mat("#f28c91");

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(70, 80), grass);
    ground.rotation.x = -Math.PI/2; ground.position.set(0,-0.42,-12); scene.add(ground);
    const road = new THREE.Mesh(new THREE.BoxGeometry(7.5,0.16,42), dirt);
    road.position.set(0,-0.28,-10); scene.add(road);
    for (const x of [-1.25,1.25]) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.055,0.025,42), mat("#f7dfad"));
      stripe.position.set(x,-0.18,-10); scene.add(stripe);
    }
    const edgeA = new THREE.Mesh(new THREE.BoxGeometry(0.22,0.28,42), wood); edgeA.position.set(-3.85,-0.1,-10); scene.add(edgeA);
    const edgeB = edgeA.clone(); edgeB.position.x=3.85; scene.add(edgeB);

    const trees: THREE.Group[]=[];
    function makeTree(x:number,z:number,scale:number) {
      const g=new THREE.Group();
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.27*scale,1.8*scale,7),wood); trunk.position.y=.5*scale;g.add(trunk);
      for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.DodecahedronGeometry((1.05-i*.12)*scale,0),[leafA,leafB,leafC][i]);crown.position.set((i-1)*.35*scale,1.65*scale+i*.38*scale,0);g.add(crown);}
      g.position.set(x,-.3,z);scene.add(g);trees.push(g);
    }
    for(let i=0;i<9;i++){makeTree(-5.2-(i%2)*.7,-25+i*4.2,0.85+(i%3)*.13);makeTree(5.2+(i%2)*.7,-23+i*4.2,0.9+((i+1)%3)*.12);}
    for(let i=0;i<18;i++){
      const bush=new THREE.Mesh(new THREE.DodecahedronGeometry(.42,0),i%2?leafA:leafB);
      bush.position.set((i%2?1:-1)*(4.1+(i%3)*.3),-.05,-22+i*2.5);scene.add(bush);
    }

    const roadMarks:THREE.Mesh[]=[];
    for(let i=0;i<14;i++){const mark=new THREE.Mesh(new THREE.BoxGeometry(.1,.035,.9),white);mark.position.set(0,-.17,2-i*2.8);scene.add(mark);roadMarks.push(mark);}

    const runner=new THREE.Group(); runner.position.set(0,0,.5);scene.add(runner);
    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.7,4,8),shirt);torso.position.y=1.18;runner.add(torso);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),skin);head.position.y=1.9;runner.add(head);
    const hat=new THREE.Group();
    const hatTop=new THREE.Mesh(new THREE.CylinderGeometry(.23,.27,.22,8),mat("#d99b42"));hatTop.position.y=2.23;hat.add(hatTop);
    const hatBrim=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.07,12),mat("#f0bd55"));hatBrim.position.y=2.12;hat.add(hatBrim);runner.add(hat);
    const pack=new THREE.Mesh(new THREE.BoxGeometry(.52,.62,.25),mat("#db7948"));pack.position.set(0,1.22,.34);runner.add(pack);
    const arms:THREE.Mesh[]=[];
    for(const x of [-.47,.47]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,3,6),skin);arm.position.set(x,1.2,0);runner.add(arm);arms.push(arm);}
    const legs:THREE.Mesh[]=[];
    for(const x of [-.19,.19]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.5,3,6),pants);leg.position.set(x,.43,0);runner.add(leg);legs.push(leg);}
    const board=new THREE.Group();
    const deck=new THREE.Mesh(new THREE.BoxGeometry(.9,.12,1.35),mat("#42d8ff",.28));deck.position.y=.12;board.add(deck);
    const boardGlow=new THREE.PointLight("#54e5ff",1.4,4);boardGlow.position.y=.4;board.add(boardGlow);board.position.y=-.18;runner.add(board);

    const ogre=new THREE.Group();ogre.position.set(0,0,5.3);scene.add(ogre);
    const belly=new THREE.Mesh(new THREE.SphereGeometry(.82,12,10),green);belly.scale.set(1.05,1.1,.78);belly.position.y=1.18;ogre.add(belly);
    const headOgre=new THREE.Mesh(new THREE.SphereGeometry(.68,12,10),greenLight);headOgre.position.set(0,2.18,0);ogre.add(headOgre);
    const hair=new THREE.Mesh(new THREE.ConeGeometry(.72,.72,8),darkGreen);hair.position.set(0,2.86,0);ogre.add(hair);
    const ears:THREE.Mesh[]=[];
    for(const x of [-.66,.66]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.24,8,7),greenLight);ear.scale.set(1,.7,.45);ear.position.set(x,2.32,0);ogre.add(ear);ears.push(ear);}
    const eyes:THREE.Mesh[]=[];
    for(const x of [-.24,.24]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.105,8,7),white);eye.position.set(x,2.28,.58);ogre.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),black);pupil.position.set(x,2.26,.67);ogre.add(pupil);eyes.push(eye);}
    const mouth=new THREE.Mesh(new THREE.BoxGeometry(.42,.12,.12),pink);mouth.position.set(0,1.9,.62);ogre.add(mouth);
    const tusks:THREE.Mesh[]=[];
    for(const x of [-.38,.38]){const tusk=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,7),white);tusk.position.set(x,1.82,.63);tusk.rotation.z=x<0?-.35:.35;ogre.add(tusk);tusks.push(tusk);}
    const ogreArms:THREE.Mesh[]=[];
    for(const x of [-.95,.95]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.19,.58,3,7),green);arm.position.set(x,1.25,0);ogre.add(arm);ogreArms.push(arm);}
    const ogreLegs:THREE.Mesh[]=[];
    for(const x of [-.38,.38]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.48,3,7),darkGreen);leg.position.set(x,.28,0);ogre.add(leg);ogreLegs.push(leg);}

    const obstacles:THREE.Group[]=[];
    for(let i=0;i<4;i++){
      const obstacle=new THREE.Group();
      if(i%3===0){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.65,0),stone);rock.position.y=.25;obstacle.add(rock);}
      else if(i%3===1){for(let j=0;j<5;j++){const leaf=new THREE.Mesh(new THREE.DodecahedronGeometry(.36,0),leafA);leaf.position.set((j-2)*.22,.25,0);obstacle.add(leaf);}const spike=new THREE.Mesh(new THREE.ConeGeometry(.1,.36,6),thorn);spike.position.set(.1,.65,.1);obstacle.add(spike);}
      else{const hedgehog=new THREE.Mesh(new THREE.SphereGeometry(.48,9,8),mat("#a77a55"));hedgehog.position.y=.3;obstacle.add(hedgehog);for(let j=0;j<7;j++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.08,.32,5),white);const a=j/7*Math.PI*2;spike.position.set(Math.cos(a)*.36,.58,Math.sin(a)*.36);obstacle.add(spike);}}
      obstacle.position.set((i%3-1)*2.5,-.15,-7-i*6);scene.add(obstacle);obstacles.push(obstacle);
    }
    const coins:THREE.Group[]=[];
    for(let i=0;i<9;i++){
      const coin=new THREE.Group();const disk=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.1,16),gold);disk.rotation.x=Math.PI/2;coin.add(disk);
      const star=new THREE.Mesh(new THREE.OctahedronGeometry(.16,0),mat("#fff4a7",.25));star.position.z=.08;coin.add(star);
      coin.position.set((i%3-1)*2.5,.75,-5-i*3.1);scene.add(coin);coins.push(coin);
    }

    const dust:THREE.Mesh[]=[];
    for(let i=0;i<12;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.09+Math.random()*.08,6,5),mat("#d9b58c"));p.position.set((Math.random()-.5)*1.3,.1,5.5+Math.random()*1.5);scene.add(p);dust.push(p);}
    const stars:THREE.Mesh[]=[];
    for(let i=0;i<16;i++){const p=new THREE.Mesh(new THREE.OctahedronGeometry(.08,0),gold);p.position.set((Math.random()-.5)*1.7,.3+Math.random()*1.8,.5+Math.random()*1.2);runner.add(p);stars.push(p);}

    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock=new THREE.Clock();let raf=0;let elapsed=0;let currentX=0;
    const resize=()=>{if(!mount.clientWidth||!mount.clientHeight)return;camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight);};
    const observer=new ResizeObserver(resize);observer.observe(mount);
    const animate=()=>{
      raf=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);elapsed+=dt;
      if(!reduced){
        const targetX=(laneRef.current-1)*2.5;currentX=THREE.MathUtils.lerp(currentX,targetX,Math.min(1,dt*7));runner.position.x=currentX;
        const speed=3.2+boostRef.current/22;
        runner.position.y=.035+Math.abs(Math.sin(elapsed*11))*0.08;
        legs.forEach((leg,i)=>{leg.rotation.x=Math.sin(elapsed*12+i*Math.PI)*.65;});
        arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(elapsed*12+i*Math.PI+Math.PI)*.55;});
        ogre.position.y=Math.abs(Math.sin(elapsed*8))*.08;ogre.position.x=Math.sin(elapsed*2)*.12;
        ogreArms.forEach((arm,i)=>{arm.rotation.x=Math.sin(elapsed*8+i*Math.PI)*.55;});
        ogreLegs.forEach((leg,i)=>{leg.rotation.x=Math.sin(elapsed*8+i*Math.PI)*.5;});
        ears.forEach((ear,i)=>{ear.rotation.z=Math.sin(elapsed*5+i)*.15;});
        board.visible=boostRef.current>0;board.rotation.z=Math.sin(elapsed*9)*.04;
        stars.forEach((star,i)=>{star.visible=boostRef.current>0;star.position.y=.3+Math.abs(Math.sin(elapsed*6+i))*.8;});
        roadMarks.forEach((mark)=>{mark.position.z+=dt*speed;if(mark.position.z>4)mark.position.z=-34;});
        trees.forEach((tree)=>{tree.position.z+=dt*speed*.75;if(tree.position.z>8)tree.position.z=-31;});
        obstacles.forEach((item)=>{item.position.z+=dt*speed;if(item.position.z>5)item.position.z=-23-Math.random()*8;});
        coins.forEach((coin)=>{coin.position.z+=dt*speed;coin.rotation.y+=dt*2.8;if(coin.position.z>5)coin.position.z=-29-Math.random()*8;});
        dust.forEach((p,i)=>{p.position.z+=dt*speed*.8;p.position.y=.1+Math.abs(Math.sin(elapsed*5+i))*0.4;if(p.position.z>7)p.position.z=4.8-Math.random()*2;});
        camera.position.x=THREE.MathUtils.lerp(camera.position.x,currentX*.12,dt*2);
        camera.lookAt(currentX*.1,1.1,-3);
      }
      renderer.render(scene,camera);
    };
    mount.appendChild(renderer.domElement);animate();
    return()=>{cancelAnimationFrame(raf);observer.disconnect();scene.traverse((obj)=>{if(obj instanceof THREE.Mesh){obj.geometry.dispose();const ms=Array.isArray(obj.material)?obj.material:[obj.material];ms.forEach((m)=>m.dispose());}});renderer.dispose();renderer.domElement.remove();};
  },[]);

  return <div className="three-scene-host three-racing-scene buto-three-scene" ref={host} role="img" aria-label="Game runner 3D di hutan dengan petualang dan raksasa hijau Buto Ijo yang mengejar">
    {!supported&&<div className="three-fallback">Tampilan 3D tidak didukung perangkat ini. Coba gunakan browser atau perangkat lain.</div>}
    <div className="three-scene-caption"><span>FOREST RUN · WORLD 01</span><b>DIKEJAR BUTO IJO</b><span className="three-boost-label">BOOST {boost}%</span></div>
  </div>;
}
