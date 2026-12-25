"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildAvatarModel, DEFAULT_AVATAR_CONFIG } from "../../components/avatar-model";
import type { AvatarConfig } from "../../components/avatar-model";
import { getActiveMissionActivity, getMissionCheckpointTrigger, getMissionExitBearing, type MissionRun } from "../../../lib/games/misi-pulau-free-roam.mjs";
import { stepCameraFollow } from "../../../lib/games/misi-pulau-camera.mjs";
import { cameraRelativeMovement, cameraViewYaw } from "../../../lib/games/misi-pulau-controls.mjs";

type RemoteAvatar = { playerId:string; displayName:string; x:number; z:number; rotation:number; avatarKey?:string; avatarConfig?:AvatarConfig };
type Position = {x:number;z:number;rotation:number};
type Props = {run:MissionRun;playerId:string;playerName:string;avatarKey?:string;avatarConfig?:AvatarConfig;remotePlayers?:RemoteAvatar[];disabled?:boolean;guideExitRequest?:number;onPosition?:(position:Position)=>void;onCheckpoint:(id:string)=>void;onActivityStep:(id:string)=>void;onFinish:()=>void};
const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
const avatarPreset=(key?:string):Partial<AvatarConfig>=>{
 const presets:Record<string,Partial<AvatarConfig>>={
  "explorer-01":{shirtColor:"#ff875f",hairColor:"#49352e",accessory:"cap",accessoryColor:"#ffd45c"},
  "comet-02":{shirtColor:"#4f9cff",hairColor:"#49352e",accessory:"comet",accessoryColor:"#b7e7ff"},
  "leaf-03":{shirtColor:"#39bd83",hairColor:"#315b48",accessory:"leaf",accessoryColor:"#a8f06b"},
  "star-04":{shirtColor:"#a27aff",hairColor:"#40365f",accessory:"star",accessoryColor:"#ffe16b"},
 };
 return presets[key??"explorer-01"]??presets["explorer-01"];
};
export default function MisiPulauWorld({run,playerId,playerName,avatarKey="explorer-01",avatarConfig,remotePlayers=[],disabled=false,guideExitRequest=0,onPosition,onCheckpoint,onActivityStep,onFinish}:Props){
 const host=useRef<HTMLDivElement>(null);
 const runRef=useRef(run),remoteRef=useRef(remotePlayers),disabledRef=useRef(disabled);
 const positionCallback=useRef(onPosition),checkpointCallback=useRef(onCheckpoint),activityCallback=useRef(onActivityStep),finishCallback=useRef(onFinish);
 const cameraOrbitTarget=useRef(0);const guideExitRef=useRef(guideExitRequest);
 const [supported,setSupported]=useState(true);
 runRef.current=run;remoteRef.current=remotePlayers;disabledRef.current=disabled;
 positionCallback.current=onPosition;checkpointCallback.current=onCheckpoint;activityCallback.current=onActivityStep;finishCallback.current=onFinish;guideExitRef.current=guideExitRequest;
 useEffect(()=>{
  const mount=host.current;if(!mount)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});}catch{setSupported(false);return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setSize(mount.clientWidth,mount.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=false;mount.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color("#9bdfff");scene.fog=new THREE.Fog("#bdeaff",42,88);
  const camera=new THREE.PerspectiveCamera(48,mount.clientWidth/mount.clientHeight,.1,180);camera.position.set(0,8,10);
  scene.add(new THREE.HemisphereLight("#eafaff","#497d62",2.25));const sun=new THREE.DirectionalLight("#fff0cf",2.3);sun.position.set(-18,28,12);scene.add(sun);
  const mat=(color:string,roughness=.86)=>new THREE.MeshStandardMaterial({color,roughness});
  const ocean=new THREE.Mesh(new THREE.CircleGeometry(70,80),mat("#4fc5df"));ocean.rotation.x=-Math.PI/2;ocean.position.y=-1.8;scene.add(ocean);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(31,33,2.2,80),mat("#f2d49a"));base.position.y=-.05;scene.add(base);
  const grass=new THREE.Mesh(new THREE.CylinderGeometry(30.5,30.5,.62,80),mat("#6fd58a"));grass.position.y=1.08;scene.add(grass);
  const meadow=new THREE.Mesh(new THREE.CircleGeometry(28.5,80),mat("#91e39a"));meadow.rotation.x=-Math.PI/2;meadow.position.y=1.405;scene.add(meadow);
  const pathMat=mat("#f3d79b");const paths=[[[0,0],[0,27]],[[0,0],[20,0]],[[0,0],[-20,0]],[[0,0],[0,20]],[[0,-12],[15,-12]],[[-14,10],[10,10]]];
  for(const [[x1,z1],[x2,z2]] of paths){const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz);const path=new THREE.Mesh(new THREE.BoxGeometry(2.1,.055,len),pathMat);path.position.set((x1+x2)/2,1.46,(z1+z2)/2);path.rotation.y=-Math.atan2(dx,dz);scene.add(path);}
  const decor=new THREE.Group();scene.add(decor);
  const tree=(x:number,z:number,s=1)=>{const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.26*s,1.25*s,7),mat("#956346"));trunk.position.set(x,1.95*s,z);decor.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(1.05*s,2.3*s,7),mat("#39b879"));crown.position.set(x,3.25*s,z);decor.add(crown);const puff=new THREE.Mesh(new THREE.SphereGeometry(.7*s,9,8),mat("#76df91"));puff.position.set(x+.2*s,3.7*s,z-.12*s);decor.add(puff);};
  const layoutTrees=[[-22,-19],[-19,-8],[-21,9],[-13,16],[-9,-15],[-3,-22],[4,-12],[8,-23],[14,-7],[22,7],[21,17],[0,14],[4,5],[-8,3],[-16,1]];
  layoutTrees.forEach(([x,z],i)=>tree(x,z,.82+(i%3)*.12));
  for(let i=0;i<12;i++){const flower=new THREE.Mesh(new THREE.SphereGeometry(.16,8,7),mat(i%2?"#ffe16b":"#ff9ac1"));const a=i*Math.PI/6;flower.position.set(Math.cos(a)*18,1.65,Math.sin(a)*18);decor.add(flower);}
  const stationGroup=new THREE.Group();scene.add(stationGroup);const activityGroup=new THREE.Group();scene.add(activityGroup);
  const buildStations=(current:MissionRun)=>{while(stationGroup.children.length){const child=stationGroup.children[0];stationGroup.remove(child);child.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>v.dispose());}});}
   for(const q of current.questions){const done=current.completedQuestionIds.includes(q.id);const pad=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.15,.22,24),mat(done?"#5ccf8d":"#9b8af1"));pad.position.set(q.x,1.57,q.z);stationGroup.add(pad);const ring=new THREE.Mesh(new THREE.TorusGeometry(.78,.09,8,24),mat(done?"#b8ffcb":"#ffe16b",.42));ring.rotation.x=Math.PI/2;ring.position.set(q.x,1.82,q.z);stationGroup.add(ring);const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.48,0),mat(done?"#aaffc4":"#fff0a8",.35));crystal.position.set(q.x,2.35,q.z);stationGroup.add(crystal);crystal.userData.questionId=q.id;}
  };
  const buildActivity=(current:MissionRun)=>{while(activityGroup.children.length){const child=activityGroup.children[0];activityGroup.remove(child);child.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>v.dispose());}});}
   const activity=getActiveMissionActivity(current);if(!activity)return;
   for(const item of activity.items){const done=activity.type==="treasure"?(current.collectedActivityItems??[]).includes(item.id):activity.items.indexOf(item)<activity.progress;
    if(done)continue;
    if(activity.type==="treasure"){const pad=new THREE.Mesh(new THREE.CylinderGeometry(.62,.72,.12,18),mat("#ffd96b"));pad.position.set(item.x,1.52,item.z);activityGroup.add(pad);const ring=new THREE.Mesh(new THREE.TorusGeometry(.52,.075,8,20),mat("#fff1a8",.4));ring.rotation.x=Math.PI/2;ring.position.set(item.x,1.7,item.z);activityGroup.add(ring);const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.38,0),mat("#ff8fe1",.32));gem.position.set(item.x,2.12,item.z);gem.userData.activityStepId=item.id;activityGroup.add(gem);}
    else{const ring=new THREE.Mesh(new THREE.TorusGeometry(.9,.13,10,28),mat("#65e4ff",.35));ring.position.set(item.x,3.05,item.z);ring.userData.activityStepId=item.id;activityGroup.add(ring);const postMat=mat("#6b9fc8");for(const side of [-1,1]){const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,2.9,8),postMat);post.position.set(item.x+side*.9,1.8,item.z);activityGroup.add(post);}}
   }
  };
  buildStations(runRef.current);buildActivity(runRef.current);
  const exitGroup=new THREE.Group();scene.add(exitGroup);const exitPad=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2,.3,32),mat("#355b7a"));exitPad.position.set(0,1.62,27);exitGroup.add(exitPad);const exitRing=new THREE.Mesh(new THREE.TorusGeometry(1.18,.18,12,36),mat("#52c9f3",.35));exitRing.position.set(0,3.4,27);exitGroup.add(exitRing);const exitGlow=new THREE.Mesh(new THREE.CircleGeometry(1,32),new THREE.MeshBasicMaterial({color:"#b3f4ff",transparent:true,opacity:.4,side:THREE.DoubleSide}));exitGlow.position.set(0,3.4,27);exitGroup.add(exitGlow);
  const local=buildAvatarModel({...DEFAULT_AVATAR_CONFIG,...avatarPreset(avatarKey),...avatarConfig},0);local.scale.setScalar(1.08);local.position.set(runRef.current.position.x,1.55,runRef.current.position.z);local.rotation.y=Math.atan2(Math.sin(runRef.current.position.rotation),Math.cos(runRef.current.position.rotation));scene.add(local);
  const remotes=new Map<string,{avatar:THREE.Group;target:THREE.Vector3;rotation:number;name:string}>();
  const syncRemoteAvatars=()=>{const incoming=remoteRef.current.filter(p=>p.playerId!==playerId);const ids=new Set(incoming.map(p=>p.playerId));for(const [id,item] of remotes){if(!ids.has(id)){scene.remove(item.avatar);item.avatar.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>v.dispose());}});remotes.delete(id);}}
   for(const p of incoming){let item=remotes.get(p.playerId);if(!item){const avatar=buildAvatarModel({...DEFAULT_AVATAR_CONFIG,...avatarPreset(p.avatarKey),...p.avatarConfig},remotes.size+1);avatar.scale.setScalar(1.02);scene.add(avatar);item={avatar,target:new THREE.Vector3(p.x,1.55,p.z),rotation:p.rotation,name:p.displayName};remotes.set(p.playerId,item);}item.target.set(p.x,1.55,p.z);item.rotation=p.rotation;item.name=p.displayName;}
  };
  const held=new Set<string>();const keyMap:Record<string,string>={arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};
  const keyDown=(e:KeyboardEvent)=>{const target=e.target;if(target instanceof HTMLElement&&target.closest("input,textarea,select,button,[contenteditable=true]"))return;const key=keyMap[e.key.toLowerCase()]??e.key.toLowerCase();if(["w","a","s","d"].includes(key)){e.preventDefault();if(!disabledRef.current)held.add(key);}};
  const keyUp=(e:KeyboardEvent)=>{const key=keyMap[e.key.toLowerCase()]??e.key.toLowerCase();held.delete(key);};
  const clearHeld=()=>held.clear();window.addEventListener("keydown",keyDown);window.addEventListener("keyup",keyUp);window.addEventListener("blur",clearHeld);
  const pointerDown=(e:PointerEvent,key:string)=>{e.preventDefault();held.add(key);};const pointerUp=(e:PointerEvent,key:string)=>{e.preventDefault();held.delete(key);};
  const keys:Record<string,string>={up:"w",down:"s",left:"a",right:"d"};
  const resize=()=>{if(!mount.clientWidth||!mount.clientHeight)return;camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight);};const observer=new ResizeObserver(resize);observer.observe(mount);
  const clock=new THREE.Clock();const camTarget=new THREE.Vector3(),look=new THREE.Vector3(),viewDirection=new THREE.Vector3();const cameraFollow={x:local.position.x,z:local.position.z,yaw:local.rotation.y};camera.position.set(cameraFollow.x-Math.sin(cameraFollow.yaw)*8,local.position.y+6.1,cameraFollow.z-Math.cos(cameraFollow.yaw)*8);camera.lookAt(look.set(cameraFollow.x,local.position.y+1.2,cameraFollow.z));let raf=0,lastLocalSync=0,cameraOrbit=0,lastGuideExitRequest=guideExitRef.current,hasSentInitialPosition=false,lastPosition:Position={x:runRef.current.position.x,z:runRef.current.position.z,rotation:runRef.current.position.rotation},lastQuestionBuild=runRef.current.completedQuestionIds.join("|"),lastActivityBuild="",triggeredQuestion:string|null=null,finished=false;const triggeredActivityItems=new Set<string>();
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animate=()=>{raf=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;syncRemoteAvatars();
   if(!disabledRef.current){let mx=0,mz=0;if(held.has("a"))mx-=1;if(held.has("d"))mx+=1;if(held.has("w"))mz-=1;if(held.has("s"))mz+=1;const moving=mx!==0||mz!==0;if(moving){const l=Math.hypot(mx,mz);mx/=l;mz/=l;camera.getWorldDirection(viewDirection);const direction=cameraRelativeMovement({x:mx,y:mz},cameraViewYaw(viewDirection));const speed=7.2;const nx=local.position.x+direction.x*speed*dt,nz=local.position.z+direction.z*speed*dt;const radius=Math.hypot(nx,nz);if(radius<28.7&&!layoutTrees.some(([tx,tz])=>Math.hypot(nx-tx,nz-tz)<1.25)){local.position.x=nx;local.position.z=nz;}const target=Math.atan2(direction.x,direction.z);const diff=Math.atan2(Math.sin(target-local.rotation.y),Math.cos(target-local.rotation.y));local.rotation.y+=diff*Math.min(1,dt*11);local.rotation.y=Math.atan2(Math.sin(local.rotation.y),Math.cos(local.rotation.y));}
    if(!reduced){const arms=local.userData.arms as THREE.Group[]|undefined,legs=local.userData.legs as THREE.Group[]|undefined;const moving=held.size>0;arms?.forEach((arm,i)=>arm.rotation.x=moving?Math.sin(t*11+i*Math.PI)*.55:Math.sin(t*1.8+i)*.05);legs?.forEach((leg,i)=>leg.rotation.x=moving?Math.sin(t*11+i*Math.PI+Math.PI)*.48:0);local.position.y=1.55+(moving?Math.abs(Math.sin(t*11))*.07:Math.sin(t*2)*.025);}
    const current=runRef.current;const signature=current.completedQuestionIds.join("|");if(signature!==lastQuestionBuild){buildStations(current);lastQuestionBuild=signature;}
    const activity=getActiveMissionActivity(current);const activitySignature=activity?activity.id+":"+activity.progress+":"+(current.collectedActivityItems??[]).length:"none";if(activitySignature!==lastActivityBuild){buildActivity(current);lastActivityBuild=activitySignature;triggeredActivityItems.clear();}
    if(!disabledRef.current){if(activity){if(activity.type==="treasure"){for(const item of activity.items){if(!(current.collectedActivityItems??[]).includes(item.id)&&!triggeredActivityItems.has(item.id)&&Math.hypot(local.position.x-item.x,local.position.z-item.z)<1.65){triggeredActivityItems.add(item.id);activityCallback.current(item.id);}}}else{const next=activity.items[activity.progress];if(next&&!triggeredActivityItems.has(next.id)&&Math.hypot(local.position.x-next.x,local.position.z-next.z)<1.8){triggeredActivityItems.add(next.id);activityCallback.current(next.id);}}}else{const trigger=getMissionCheckpointTrigger(current,{x:local.position.x,z:local.position.z},triggeredQuestion);if(trigger.resetTriggered)triggeredQuestion=null;if(trigger.questionId){triggeredQuestion=trigger.questionId;checkpointCallback.current(trigger.questionId);}}}
    if(current.completedQuestionIds.length===current.questions.length&&!finished&&Math.hypot(local.position.x,local.position.z-27)<2.4){finished=true;finishCallback.current();}
    if(positionCallback.current&&t*1000-lastLocalSync>1000&&(!hasSentInitialPosition||Math.hypot(local.position.x-lastPosition.x,local.position.z-lastPosition.z)>.35||Math.abs(local.rotation.y-lastPosition.rotation)>.2)){lastLocalSync=t*1000;hasSentInitialPosition=true;lastPosition={x:local.position.x,z:local.position.z,rotation:local.rotation.y};positionCallback.current(lastPosition);}
   }
   if(guideExitRef.current!==lastGuideExitRequest){lastGuideExitRequest=guideExitRef.current;cameraOrbitTarget.current=getMissionExitBearing(local.position,cameraFollow.yaw);}
   const nextCamera=stepCameraFollow(cameraFollow,{x:local.position.x,z:local.position.z,yaw:cameraFollow.yaw},dt);cameraFollow.x=nextCamera.x;cameraFollow.z=nextCamera.z;const orbitDelta=Math.atan2(Math.sin(cameraOrbitTarget.current-cameraOrbit),Math.cos(cameraOrbitTarget.current-cameraOrbit));cameraOrbit+=clamp(orbitDelta,-2.2*dt,2.2*dt);const viewYaw=cameraFollow.yaw+cameraOrbit;const forwardX=Math.sin(viewYaw),forwardZ=Math.cos(viewYaw);camTarget.set(cameraFollow.x-forwardX*8,local.position.y+6.1,cameraFollow.z-forwardZ*8);camera.position.lerp(camTarget,Math.min(1,dt*2.8));camera.lookAt(look.set(cameraFollow.x,local.position.y+1.2,cameraFollow.z));
   for(const item of remotes.values()){item.avatar.position.x=THREE.MathUtils.damp(item.avatar.position.x,item.target.x,10,dt);item.avatar.position.z=THREE.MathUtils.damp(item.avatar.position.z,item.target.z,10,dt);const diff=Math.atan2(Math.sin(item.rotation-item.avatar.rotation.y),Math.cos(item.rotation-item.avatar.rotation.y));item.avatar.rotation.y+=diff*Math.min(1,dt*9);if(!reduced){const arms=item.avatar.userData.arms as THREE.Group[]|undefined;arms?.forEach((arm,i)=>arm.rotation.x=Math.sin(t*2.8+i*Math.PI)*.12);item.avatar.position.y=1.55+Math.sin(t*2.5)*.035;}}
   exitRing.rotation.y=t*.35;exitRing.rotation.z=Math.sin(t*.8)*.06;renderer.render(scene,camera);
  };animate();
  const dpad=mount.parentElement?.querySelectorAll<HTMLButtonElement>("[data-misi-direction]");const onDown=(e:PointerEvent)=>{const el=e.currentTarget as HTMLButtonElement;el.setPointerCapture(e.pointerId);pointerDown(e,keys[el.dataset.misiDirection??""]);};const onUp=(e:PointerEvent)=>{const el=e.currentTarget as HTMLButtonElement;pointerUp(e,keys[el.dataset.misiDirection??""]);if(el.hasPointerCapture(e.pointerId))el.releasePointerCapture(e.pointerId);};
  dpad?.forEach(el=>{el.addEventListener("pointerdown",onDown);el.addEventListener("pointerup",onUp);el.addEventListener("pointercancel",onUp);el.addEventListener("lostpointercapture",onUp);});
  return()=>{cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener("keydown",keyDown);window.removeEventListener("keyup",keyUp);window.removeEventListener("blur",clearHeld);dpad?.forEach(el=>{el.removeEventListener("pointerdown",onDown);el.removeEventListener("pointerup",onUp);el.removeEventListener("pointercancel",onUp);el.removeEventListener("lostpointercapture",onUp);});scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(v=>v.dispose());}});renderer.dispose();renderer.domElement.remove();};
 },[playerId,avatarKey,avatarConfig]);
 return <div className="misi-pulau-world-wrap"><div className="misi-pulau-world" ref={host} role="application" aria-label="Dunia Misi Pulau 3D. Gerakkan avatar dengan WASD, panah, atau panel sentuh.">{!supported?<div className="misi-pulau-world-fallback">Perangkat ini tidak mendukung WebGL. Gunakan panel arah di layar.</div>:null}<div className="misi-pulau-world-caption"><span>🏝️ MISI PULAU</span><b>{playerName||"PENJELAJAH"} · JELAJAH BEBAS</b></div></div><div className="misi-pulau-camera-pad" aria-label="Kontrol kamera"><button type="button" aria-label="Putar kamera ke kiri" title="Putar kamera ke kiri" onClick={()=>{cameraOrbitTarget.current=Math.atan2(Math.sin(cameraOrbitTarget.current-Math.PI/4),Math.cos(cameraOrbitTarget.current-Math.PI/4));}}>↶</button><button type="button" aria-label="Reset kamera" title="Reset kamera" onClick={()=>{cameraOrbitTarget.current=0;}}>◎</button><button type="button" aria-label="Putar kamera ke kanan" title="Putar kamera ke kanan" onClick={()=>{cameraOrbitTarget.current=Math.atan2(Math.sin(cameraOrbitTarget.current+Math.PI/4),Math.cos(cameraOrbitTarget.current+Math.PI/4));}}>↷</button></div><div className="misi-pulau-touch-pad" aria-label="Panel gerak sentuh"><button data-misi-direction="up" type="button" aria-label="Maju">↑</button><div><button data-misi-direction="left" type="button" aria-label="Kiri">←</button><button data-misi-direction="down" type="button" aria-label="Mundur">↓</button><button data-misi-direction="right" type="button" aria-label="Kanan">→</button></div></div></div>;
}
