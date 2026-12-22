"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { AvatarConfig } from "./three-world-scene";

const choices: [keyof AvatarConfig,string,[string,string][]][] = [
  ["skinColor","Warna kulit",[["#f5c49e","Sawo matang muda"],["#e8ae83","Hangat"],["#c9875d","Cokelat"],["#75452f","Gelap"]]],
  ["hairStyle","Model rambut",[["short","Pendek"],["curly","Keriting"],["long","Panjang"],["spiky","Runcing"]]],
  ["hairColor","Warna rambut",[["#49352e","Cokelat"],["#211b25","Hitam"],["#b87942","Cokelat terang"],["#d9d4ca","Perak"],["#315b48","Hijau gelap"],["#40365f","Ungu gelap"]]],
  ["eyeColor","Warna mata",[["#3b5273","Biru gelap"],["#2f795e","Hijau"],["#553b86","Ungu"]]],
  ["shirtColor","Warna baju",[["#ff875f","Jingga"],["#4f9cff","Biru"],["#39bd83","Hijau"],["#a27aff","Ungu"],["#f05f9b","Merah muda"],["#ffd45c","Kuning"]]],
  ["pantsColor","Warna celana",[["#344b70","Biru tua"],["#4c5d7d","Biru abu"],["#684b83","Ungu tua"],["#34745f","Hijau tua"]]],
  ["shoeColor","Warna sepatu",[["#f7f8ff","Putih"],["#ffd45c","Kuning"],["#ff875f","Jingga"],["#344b70","Biru tua"]]],
  ["accessory","Aksesori",[["none","Tanpa aksesori"],["cap","Topi petualang"],["comet","Orbit komet"],["leaf","Daun"],["star","Bintang"]]],
];

function AvatarPreview({config}:{config:AvatarConfig}) {
  const host=useRef<HTMLDivElement>(null);
  const signature=JSON.stringify(config);
  useEffect(()=>{
    const mount=host.current;
    if(!mount)return;
    let renderer:THREE.WebGLRenderer;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});}
    catch{mount.textContent="Pratinjau 3D tidak tersedia di perangkat ini. Pilihan avatar tetap dapat disimpan.";return;}
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setSize(mount.clientWidth||240,mount.clientHeight||240);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    mount.replaceChildren(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(32,(mount.clientWidth||240)/(mount.clientHeight||240),.1,30);
    camera.position.set(0,2.1,7.4);camera.lookAt(0,1.25,0);
    scene.add(new THREE.HemisphereLight("#ffffff","#607c9b",2));
    const light=new THREE.DirectionalLight("#fff0d5",2.2);light.position.set(-3,5,5);scene.add(light);
    const material=(color:string)=>new THREE.MeshStandardMaterial({color,roughness:.72});
    const skin=material(config.skinColor),hair=material(config.hairColor),shirt=material(config.shirtColor),pants=material(config.pantsColor),shoes=material(config.shoeColor),eyes=material(config.eyeColor),accent=material("#ffd45c");
    const avatar=new THREE.Group();scene.add(avatar);
    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.52,5,10),shirt);torso.position.y=1.02;torso.scale.z=.72;avatar.add(torso);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.39,20,16),skin);head.position.y=1.78;avatar.add(head);
    const hairTop=new THREE.Mesh(config.hairStyle==="spiky"?new THREE.ConeGeometry(.43,.72,8):new THREE.SphereGeometry(.405,18,12),hair);
    hairTop.scale.set(1.02,config.hairStyle==="spiky"?.85:config.hairStyle==="curly"?.68:.5,1.02);hairTop.position.y=config.hairStyle==="spiky"?2.18:2.04;avatar.add(hairTop);
    if(config.hairStyle==="long"){const back=new THREE.Mesh(new THREE.CapsuleGeometry(.16,.42,4,8),hair);back.position.set(0,1.72,-.28);avatar.add(back);}
    if(config.hairStyle==="curly")for(const x of [-.24,0,.24]){const curl=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),hair);curl.position.set(x,2.12,.02);avatar.add(curl);}
    for(const x of [-.145,.145]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),eyes);eye.position.set(x,1.81,.355);avatar.add(eye);}
    const smile=new THREE.Mesh(new THREE.TorusGeometry(.09,.018,6,14,Math.PI),material("#3b5273"));smile.position.set(0,1.67,.36);smile.rotation.z=Math.PI;avatar.add(smile);
    for(const side of [-1,1]){
      const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.43,4,8),shirt);arm.position.set(side*.47,1.12,0);arm.rotation.z=side*-.2;avatar.add(arm);
      const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.145,.42,4,8),pants);leg.position.set(side*.19,.39,0);avatar.add(leg);
      const foot=new THREE.Mesh(new THREE.BoxGeometry(.28,.14,.42),shoes);foot.position.set(side*.19,.12,.09);avatar.add(foot);
    }
    if(config.accessory==="cap"){const cap=new THREE.Mesh(new THREE.SphereGeometry(.43,16,10,0,Math.PI*2,0,Math.PI/2),accent);cap.position.y=2.08;avatar.add(cap);}
    if(config.accessory==="comet"){const orbit=new THREE.Mesh(new THREE.TorusGeometry(.48,.045,7,24),accent);orbit.position.y=2;orbit.rotation.x=.45;avatar.add(orbit);}
    if(config.accessory==="leaf"){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.2,12,10),material("#69c879"));leaf.scale.set(.55,1.5,.35);leaf.position.set(.2,2.25,0);leaf.rotation.z=-.55;avatar.add(leaf);}
    if(config.accessory==="star"){const star=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,0),accent);star.position.y=2.35;avatar.add(star);}
    const platform=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.35,.18,40),material("#8bd9c0"));platform.position.y=-.08;scene.add(platform);
    let frame=0,alive=true;
    const observer=new ResizeObserver(()=>{if(!mount.clientWidth||!mount.clientHeight)return;camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight);});
    observer.observe(mount);
    const animate=()=>{if(!alive)return;frame=requestAnimationFrame(animate);avatar.rotation.y=Math.sin(performance.now()*.00045)*.16;renderer.render(scene,camera);};animate();
    return()=>{alive=false;cancelAnimationFrame(frame);observer.disconnect();scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose());}});renderer.dispose();renderer.domElement.remove();};
  },[signature]);
  return <div className="avatar-preview-3d" ref={host} role="img" aria-label="Pratinjau karakter 3D yang mengikuti pilihan avatar"/>;
}

export default function AvatarCustomizer({initialConfig}:{initialConfig:AvatarConfig}) {
  const [config,setConfig]=useState<AvatarConfig>(initialConfig);
  const defaults:AvatarConfig={skinColor:"#f5c49e",hairStyle:"short",hairColor:"#49352e",eyeColor:"#3b5273",shirtColor:"#ff875f",pantsColor:"#344b70",shoeColor:"#f7f8ff",accessory:"cap"};
  const randomize=()=>setConfig(Object.fromEntries(choices.map(([key,,options])=>[key,options[Math.floor(Math.random()*options.length)][0]])) as AvatarConfig);
  const reset=()=>setConfig(defaults);
  return <>
    <div className="avatar-preview-wrap"><AvatarPreview config={config}/><span>PRATINJAU 3D · BERUBAH LANGSUNG</span></div>
    <div className="avatar-custom-actions"><button type="button" onClick={randomize}>🎲 Acak</button><button type="button" onClick={reset}>↺ Atur ulang</button></div>
    <div className="avatar-custom-grid">{choices.map(([name,label,options])=><div className="avatar-custom-field" key={name}><label htmlFor={name}>{label}</label><select id={name} name={name} value={config[name]} onChange={e=>setConfig(current=>({...current,[name]:e.target.value}))}>{options.map(([value,text])=><option key={value} value={value}>{text}</option>)}</select></div>)}</div>
  </>;
}
