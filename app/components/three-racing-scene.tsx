"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Props={chase?:number;boost?:number;lane?:number;jumping?:boolean;sliding?:boolean;paused?:boolean;stopped?:boolean;finishGate?:boolean;onHit?:()=>void;onCoin?:()=>void;onQuizGate?: (round:number)=>void;onFinish?:()=>void};

export default function ThreeRacingScene({chase=0,boost=0,lane=1,jumping=false,sliding=false,paused=false,stopped=false,finishGate=false,onHit,onCoin,onQuizGate,onFinish}:Props){
  const host=useRef<HTMLDivElement>(null);const [supported,setSupported]=useState(true);
  const chaseRef=useRef(chase),boostRef=useRef(boost),laneRef=useRef(lane),jumpRef=useRef(jumping),slideRef=useRef(sliding),pauseRef=useRef(paused),stopRef=useRef(stopped),finishRef=useRef(finishGate),hitRef=useRef(onHit),coinRef=useRef(onCoin),quizGateRef=useRef(onQuizGate),finishCallbackRef=useRef(onFinish);
  useEffect(()=>{chaseRef.current=chase;},[chase]);useEffect(()=>{boostRef.current=boost;},[boost]);useEffect(()=>{laneRef.current=lane;},[lane]);useEffect(()=>{jumpRef.current=jumping;},[jumping]);useEffect(()=>{slideRef.current=sliding;},[sliding]);useEffect(()=>{pauseRef.current=paused;},[paused]);useEffect(()=>{stopRef.current=stopped;},[stopped]);useEffect(()=>{finishRef.current=finishGate;},[finishGate]);useEffect(()=>{hitRef.current=onHit;},[onHit]);useEffect(()=>{coinRef.current=onCoin;},[onCoin]);useEffect(()=>{quizGateRef.current=onQuizGate;},[onQuizGate]);useEffect(()=>{finishCallbackRef.current=onFinish;},[onFinish]);
  useEffect(()=>{
    const mount=host.current;if(!mount)return;let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});}catch{setSupported(false);return;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;
    const scene=new THREE.Scene();scene.background=new THREE.Color("#a8e6ff");scene.fog=new THREE.FogExp2("#b9e9d4",.018);
    const camera=new THREE.PerspectiveCamera(54,mount.clientWidth/mount.clientHeight,.1,90);const fitCamera=()=>{const width=mount.clientWidth,height=mount.clientHeight;if(!width||!height)return;const aspect=width/height;camera.aspect=aspect;camera.fov=aspect<.8?66:aspect>1.8?56:60;camera.position.set(0,aspect<.8?6.7:6.2,aspect<.8?13.2:11.5);camera.lookAt(0,1.15,-3);camera.updateProjectionMatrix();renderer.setSize(width,height,false);};fitCamera();
    scene.add(new THREE.HemisphereLight("#f5fbff","#496f42",2.1));const sun=new THREE.DirectionalLight("#fff1cb",2.3);sun.position.set(-7,13,8);scene.add(sun);
    const mat=(color:string,roughness=.82)=>new THREE.MeshStandardMaterial({color,roughness});
    const dirt=mat("#b77c4c"),grass=mat("#65c879"),wood=mat("#8c5938"),leafA=mat("#269b58"),leafB=mat("#48bd6c"),leafC=mat("#83d86d");
    const gold=mat("#ffd34e",.35),stone=mat("#777d80"),thorn=mat("#d94e57"),skin=mat("#f0bd91"),shirt=mat("#3f8ce8"),pants=mat("#33446d");
    const green=mat("#39ad58"),greenLight=mat("#65cf70"),darkGreen=mat("#176c43"),white=mat("#fff9e9"),black=mat("#263044"),pink=mat("#f28c91");
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(70,680),grass);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.42,-330);scene.add(ground);
    const road=new THREE.Mesh(new THREE.BoxGeometry(9.6,.16,620),dirt);road.position.set(0,-.28,-300);scene.add(road);
    for(const x of [-1.35,1.35]){const line=new THREE.Mesh(new THREE.BoxGeometry(.055,.025,620),mat("#f7dfad"));line.position.set(x,-.18,-300);scene.add(line);}
    const edge=new THREE.Mesh(new THREE.BoxGeometry(.22,.28,620),wood);edge.position.set(-4.9,-.1,-300);scene.add(edge);const edge2=edge.clone();edge2.position.x=4.9;scene.add(edge2);
    const trees:THREE.Group[]=[];
    function makeTree(x:number,z:number,scale:number){const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.27*scale,1.8*scale,7),wood);trunk.position.y=.5*scale;g.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.DodecahedronGeometry((1.05-i*.12)*scale,0),[leafA,leafB,leafC][i]);crown.position.set((i-1)*.35*scale,1.65*scale+i*.38*scale,0);g.add(crown);}g.position.set(x,-.3,z);scene.add(g);trees.push(g);}
    for(let i=0;i<9;i++){makeTree(-5.2-(i%2)*.7,-95+i*8.5,.85+(i%3)*.13);makeTree(5.2+(i%2)*.7,-92+i*8.5,.9+((i+1)%3)*.12);}
    for(let i=0;i<18;i++){const bush=new THREE.Mesh(new THREE.DodecahedronGeometry(.42,0),i%2?leafA:leafB);bush.position.set((i%2?1:-1)*(4.1+(i%3)*.3),-.05,-22+i*2.5);scene.add(bush);}
    const roadMarks:THREE.Mesh[]=[];for(let i=0;i<36;i++){const mark=new THREE.Mesh(new THREE.BoxGeometry(.1,.035,.9),white);mark.position.set(0,-.17,2-i*3);scene.add(mark);roadMarks.push(mark);}
    const runner=new THREE.Group();runner.position.set(0,0,.5);scene.add(runner);
    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.7,4,8),shirt);torso.position.y=1.18;runner.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),skin);head.position.y=1.9;runner.add(head);
    const hat=new THREE.Group();const hatTop=new THREE.Mesh(new THREE.CylinderGeometry(.23,.27,.22,8),mat("#d99b42"));hatTop.position.y=2.23;hat.add(hatTop);const brim=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.07,12),mat("#f0bd55"));brim.position.y=2.12;hat.add(brim);runner.add(hat);
    const pack=new THREE.Mesh(new THREE.BoxGeometry(.52,.62,.25),mat("#db7948"));pack.position.set(0,1.22,.34);runner.add(pack);
    const arms:THREE.Mesh[]=[];for(const x of [-.47,.47]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.48,3,6),skin);arm.position.set(x,1.2,0);runner.add(arm);arms.push(arm);}
    const legs:THREE.Mesh[]=[];for(const x of [-.19,.19]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.5,3,6),pants);leg.position.set(x,.43,0);runner.add(leg);legs.push(leg);}
    const board=new THREE.Group();const deck=new THREE.Mesh(new THREE.BoxGeometry(.9,.12,1.35),mat("#42d8ff",.28));deck.position.y=.12;board.add(deck);const glow=new THREE.PointLight("#54e5ff",1.4,4);glow.position.y=.4;board.add(glow);board.position.y=-.18;runner.add(board);
    const tiger=new THREE.Group();tiger.position.set(0,0,5.3);scene.add(tiger);
    const tigerFur=mat("#f59e0b"),tigerStripe=mat("#20252d"),tigerBelly=mat("#fff0c5"),tigerPink=mat("#e88b83");
    const tigerBody=new THREE.Mesh(new THREE.BoxGeometry(1.55,1.15,1.9),tigerFur);tigerBody.position.y=1.05;tiger.add(tigerBody);
    for(const z of [-.55,0,.55]){const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.6,.16,.22),tigerStripe);stripe.position.set(0,1.58,z);tiger.add(stripe);}
    const tigerChest=new THREE.Mesh(new THREE.BoxGeometry(1.2,.25,1.5),tigerBelly);tigerChest.position.set(0,.52,0);tiger.add(tigerChest);
    const tigerHead=new THREE.Mesh(new THREE.BoxGeometry(1.45,1.2,1.2),tigerFur);tigerHead.position.set(0,1.45,-1.25);tiger.add(tigerHead);
    const tigerSnout=new THREE.Mesh(new THREE.BoxGeometry(.85,.5,.45),tigerBelly);tigerSnout.position.set(0,1.2,-1.85);tiger.add(tigerSnout);
    const tigerNose=new THREE.Mesh(new THREE.BoxGeometry(.28,.18,.15),mat("#991b1b"));tigerNose.position.set(0,1.38,-2.08);tiger.add(tigerNose);
    for(const x of [-.48,.48]){const ear=new THREE.Mesh(new THREE.SphereGeometry(.23,8,7),tigerFur);ear.position.set(x,2.08,-1.25);tiger.add(ear);const eye=new THREE.Mesh(new THREE.SphereGeometry(.12,8,7),white);eye.position.set(x*.62,1.58,-1.88);tiger.add(eye);const pupil=new THREE.Mesh(new THREE.SphereGeometry(.055,8,6),black);pupil.position.set(x*.62,1.58,-1.99);tiger.add(pupil);const cheek=new THREE.Mesh(new THREE.SphereGeometry(.25,8,7),tigerBelly);cheek.position.set(x*.68,1.08,-1.78);tiger.add(cheek);}
    const tigerMouth=new THREE.Mesh(new THREE.BoxGeometry(.38,.09,.08),tigerPink);tigerMouth.position.set(0,.99,-2.03);tiger.add(tigerMouth);
    const tigerArms:THREE.Mesh[]=[];for(const x of [-.55,.55]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.18,.48,3,7),tigerFur);leg.position.set(x,.42,-.58);tiger.add(leg);tigerArms.push(leg);}
    const tigerLegs:THREE.Mesh[]=[];for(const x of [-.55,.55]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.5,3,7),tigerFur);leg.position.set(x,.42,.58);tiger.add(leg);tigerLegs.push(leg);}
    const tigerTail=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.72,3,6),tigerFur);tigerTail.rotation.x=Math.PI/2;tigerTail.position.set(0,1.22,1.45);tiger.add(tigerTail);
    const tigerTailTip=new THREE.Mesh(new THREE.SphereGeometry(.12,7,6),tigerStripe);tigerTailTip.position.set(0,1.22,1.9);tiger.add(tigerTailTip);
    type Obstacle={group:THREE.Group;lane:number;kind:"jump"|"bush"|"slide";hit:boolean};const obstacles:Obstacle[]=[];
    function addObstacle(item:Obstacle){
      item.group.clear();
      if(item.kind==="jump"){
        const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.62,0),stone);rock.position.y=.25;item.group.add(rock);
        const moss=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),leafA);moss.position.set(.18,.55,.08);moss.scale.set(1,.45,1);item.group.add(moss);
      }else if(item.kind==="bush"){
        const shrub=new THREE.Mesh(new THREE.SphereGeometry(.62,10,8),leafB);shrub.position.y=.48;item.group.add(shrub);
        for(let i=0;i<4;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),i%2?leafA:leafC);leaf.position.set(Math.cos(i*1.6)*.38,.58,Math.sin(i*1.6)*.38);item.group.add(leaf);}
        for(let i=0;i<3;i++){const flower=new THREE.Mesh(new THREE.ConeGeometry(.12,.26,5),thorn);flower.position.set((i-1)*.34,.9,(i%2?-.2:.2));item.group.add(flower);}
      }else{
        const shell=new THREE.Mesh(new THREE.SphereGeometry(.62,10,8,0,Math.PI*2,0,Math.PI/2),mat("#527b35"));shell.position.y=.28;item.group.add(shell);
        const head=new THREE.Mesh(new THREE.SphereGeometry(.23,8,7),mat("#9acb68"));head.position.set(0,.35,.55);item.group.add(head);
        for(let i=0;i<7;i++){const spike=new THREE.Mesh(new THREE.ConeGeometry(.09,.32,5),mat("#d9c99a"));spike.position.set(Math.cos(i/7*Math.PI*2)*.38,.52,Math.sin(i/7*Math.PI*2)*.3);spike.rotation.z=-Math.cos(i/7*Math.PI*2)*.45;item.group.add(spike);}
      }
    }
    // Rintangan ditempatkan dalam barisan yang terukur, satu lajur terhalang
    // setiap baris. Jarak cukup untuk membaca pola dan menghindar.
    let obstacleSpawnIndex=6;const obstacleStartZ=[-24,-48.3,-121.2,-145.5,-169.8,-194.1];for(let i=0;i<obstacleStartZ.length;i++){const item:Obstacle={group:new THREE.Group(),lane:(i*2+1)%3,kind:(["jump","bush","slide"] as const)[i%3],hit:false};item.group.position.set((item.lane-1)*2.5,-.15,obstacleStartZ[i]);addObstacle(item);scene.add(item.group);obstacles.push(item);}
    const coinRowStartZ=[-12,-36.3,-60.6,-121.2,-145.5];const coins:THREE.Group[]=[];for(let i=0;i<15;i++){const coin=new THREE.Group();const disk=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.1,16),gold);disk.rotation.x=Math.PI/2;coin.add(disk);const star=new THREE.Mesh(new THREE.OctahedronGeometry(.16,0),mat("#fff4a7",.25));star.position.z=.08;coin.add(star);const row=Math.floor(i/3),step=i%3;const coinLane=(row+1)%3;coin.position.set((coinLane-1)*2.5,.82,coinRowStartZ[row]-step*2.8);scene.add(coin);coins.push(coin);}
    function recycleCoin(coin:THREE.Group){const laneX=coin.position.x;const sameLane=coins.filter(other=>Math.abs(other.position.x-laneX)<.01);const farthest=Math.min(...sameLane.map(other=>other.position.z));let nextZ=farthest-2.8;while(quizGates.some(gate=>!gate.triggered&&Math.abs(nextZ-gate.group.position.z)<10))nextZ-=2.8;coin.position.z=nextZ;}
    const quizGates:{group:THREE.Group;round:number;triggered:boolean}[]=[];
    for(let round=1;round<=5;round++){
      const gate=new THREE.Group(),pillarMat=mat("#78350f");
      for(const x of [-4.6,4.6]){const pillar=new THREE.Mesh(new THREE.BoxGeometry(.65,5.2,.65),pillarMat);pillar.position.set(x,2.6,0);gate.add(pillar);}
      const beam=new THREE.Mesh(new THREE.BoxGeometry(10.2,.9,.8),mat("#2563eb",.35));beam.position.y=4.9;gate.add(beam);
      const portal=new THREE.Mesh(new THREE.PlaneGeometry(8.6,4.5),new THREE.MeshBasicMaterial({color:"#60a5fa",transparent:true,opacity:.22,side:THREE.DoubleSide}));portal.position.y=2.25;gate.add(portal);
      gate.position.set(0,-.1,-82-(round-1)*216);scene.add(gate);quizGates.push({group:gate,round,triggered:false});
    }
    const dust:THREE.Mesh[]=[];for(let i=0;i<12;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.1,6,5),mat("#d9b58c"));p.position.set((Math.random()-.5)*1.3,.1,5.5+Math.random()*1.5);scene.add(p);dust.push(p);}
    const stars:THREE.Mesh[]=[];for(let i=0;i<16;i++){const p=new THREE.Mesh(new THREE.OctahedronGeometry(.08,0),gold);p.position.set((Math.random()-.5)*1.7,.3+Math.random()*1.8,.5+Math.random()*1.2);runner.add(p);stars.push(p);}
    const finish=new THREE.Group(),postMat=mat("#92400e");
    for(const x of [-4.8,4.8]){const post=new THREE.Mesh(new THREE.BoxGeometry(.8,6.2,.8),postMat);post.position.set(x,3.1,0);finish.add(post);}
    const bannerCanvas=document.createElement("canvas");bannerCanvas.width=512;bannerCanvas.height=128;const bannerCtx=bannerCanvas.getContext("2d");if(bannerCtx){bannerCtx.fillStyle="#facc15";bannerCtx.fillRect(0,0,512,128);bannerCtx.strokeStyle="#78350f";bannerCtx.lineWidth=10;bannerCtx.strokeRect(5,5,502,118);bannerCtx.fillStyle="#1e293b";bannerCtx.font="bold 34px sans-serif";bannerCtx.textAlign="center";bannerCtx.textBaseline="middle";bannerCtx.fillText("FINISH - AMAN DARI MACAN!",256,64);}
    const bannerTexture=new THREE.CanvasTexture(bannerCanvas);const banner=new THREE.Mesh(new THREE.BoxGeometry(10.2,1.8,.4),new THREE.MeshBasicMaterial({map:bannerTexture}));banner.position.y=5.5;finish.add(banner);
    const checkCanvas=document.createElement("canvas");checkCanvas.width=256;checkCanvas.height=64;const checkCtx=checkCanvas.getContext("2d");if(checkCtx){for(let row=0;row<2;row++){for(let col=0;col<8;col++){checkCtx.fillStyle=(row+col)%2===0?"#ffffff":"#111827";checkCtx.fillRect(col*32,row*32,32,32);}}}
    const checkTexture=new THREE.CanvasTexture(checkCanvas);const finishLine=new THREE.Mesh(new THREE.PlaneGeometry(9.2,1.8),new THREE.MeshBasicMaterial({map:checkTexture}));finishLine.rotation.x=-Math.PI/2;finishLine.position.y=.05;finish.add(finishLine);
    const finishBarrier=new THREE.Mesh(new THREE.BoxGeometry(9.2,1.2,.3),mat("#b45309"));finishBarrier.position.set(0,5,.2);finishBarrier.visible=false;finish.add(finishBarrier);
    finish.position.set(0,-.1,-85);finish.visible=false;scene.add(finish);
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,clock=new THREE.Clock();let raf=0,elapsed=0,currentX=0,invulnerableUntil=0,gateMoving=false,finishTriggered=false;
    const resize=()=>fitCamera();
    const observer=new ResizeObserver(resize);observer.observe(mount);
    const animate=()=>{
      raf=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);elapsed+=dt;
      if(!pauseRef.current&&!stopRef.current){
        const targetX=(laneRef.current-1)*2.5;currentX=THREE.MathUtils.lerp(currentX,targetX,Math.min(1,dt*7));runner.position.x=currentX;
        const speed=18+(boostRef.current>0?9:0);runner.position.y=jumpRef.current?.9:slideRef.current?-.25:(reduced?0:.035+Math.abs(Math.sin(elapsed*11))*.08);runner.scale.y=slideRef.current?.62:1;
        legs.forEach((leg,i)=>{leg.rotation.x=Math.sin(elapsed*17+i*Math.PI)*.65;});arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(elapsed*17+i*Math.PI+Math.PI)*.55;});
        tiger.position.y=Math.abs(Math.sin(elapsed*10))*.08;tiger.position.x=Math.sin(elapsed*2)*.12;tiger.position.z=THREE.MathUtils.lerp(tiger.position.z,Math.max(2.4,5.3-chaseRef.current*.72),Math.min(1,dt*2.8));tigerArms.forEach((leg,i)=>{leg.rotation.x=Math.sin(elapsed*11+i*Math.PI)*.5;});tigerLegs.forEach((leg,i)=>{leg.rotation.x=Math.sin(elapsed*8+i*Math.PI)*.5;});tigerTail.rotation.z=Math.sin(elapsed*7)*.22;
        board.visible=boostRef.current>0;board.rotation.z=Math.sin(elapsed*9)*.04;stars.forEach((star,i)=>{star.visible=boostRef.current>0;star.position.y=.3+Math.abs(Math.sin(elapsed*6+i))*.8;});
        roadMarks.forEach(mark=>{mark.position.z+=dt*speed;if(mark.position.z>4)mark.position.z=-88;});trees.forEach(tree=>{tree.position.z+=dt*speed*.75;if(tree.position.z>8)tree.position.z=-31;});
        obstacles.forEach(item=>{
          item.group.position.z+=dt*speed;
          if(!item.hit&&Math.abs(item.group.position.z-runner.position.z)<1.55&&Math.abs(currentX-(item.lane-1)*2.5)<1.12){
            const avoided=jumpRef.current||slideRef.current;
            if(!avoided&&performance.now()>invulnerableUntil){item.hit=true;invulnerableUntil=performance.now()+1250;hitRef.current?.();}
          }
          if(item.group.position.z>5){
            const farthest=Math.min(...obstacles.map(other=>other.group.position.z));
            let nextZ=farthest-24.3;
            while(quizGates.some(gate=>!gate.triggered&&Math.abs(nextZ-gate.group.position.z)<18))nextZ-=24.3;
            item.group.position.z=nextZ;
            item.lane=(obstacleSpawnIndex*2+1)%3;
            item.kind=(["jump","bush","slide"] as const)[obstacleSpawnIndex%3];
            obstacleSpawnIndex+=1;
            item.hit=false;item.group.position.x=(item.lane-1)*2.5;addObstacle(item);
          }
        });
        coins.forEach(coin=>{coin.position.z+=dt*speed;coin.rotation.y+=dt*2.8;if(Math.abs(coin.position.z-runner.position.z)<1.75&&Math.abs(currentX-coin.position.x)<1.35){recycleCoin(coin);coinRef.current?.();}else if(coin.position.z>5){recycleCoin(coin);}});
        dust.forEach((p,i)=>{p.position.z+=dt*speed*.8;p.position.y=.1+Math.abs(Math.sin(elapsed*5+i))*.4;if(p.position.z>7)p.position.z=4.8-Math.random()*2;});
        quizGates.forEach(gate=>{gate.group.position.z+=dt*speed;if(!gate.triggered&&gate.group.position.z>=-.5){gate.triggered=true;quizGateRef.current?.(gate.round);}if(gate.triggered&&gate.group.position.z>18)gate.group.visible=false;});
        if(finishRef.current&&!gateMoving){finish.visible=true;gateMoving=true;finish.position.z=-85;finishTriggered=false;}
        if(gateMoving){finish.position.z+=dt*speed;if(finish.position.z>1){gateMoving=false;finishBarrier.visible=true;finishBarrier.position.y=.8;if(!finishTriggered){finishTriggered=true;finishCallbackRef.current?.();}}}
      }
      renderer.render(scene,camera);
    };
    mount.appendChild(renderer.domElement);animate();
    return()=>{cancelAnimationFrame(raf);observer.disconnect();scene.traverse(obj=>{if(obj instanceof THREE.Mesh){obj.geometry.dispose();const materials=Array.isArray(obj.material)?obj.material:[obj.material];materials.forEach(m=>m.dispose());}});renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div className="three-scene-host three-racing-scene buto-three-scene" ref={host} role="img" aria-label="Petualang berlari di hutan tiga lajur, menghindari rintangan dan macan">
    {!supported&&<div className="three-fallback">Tampilan 3D tidak didukung perangkat ini. Coba gunakan browser atau perangkat lain.</div>}
    <div className="three-scene-caption"><span>FOREST RUN · WORLD 01</span><b>DIKEJAR MACAN</b><span className="three-boost-label">BOOST {boost}%</span></div>
  </div>;
}
