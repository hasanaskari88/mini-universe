import * as THREE from "three";
export type AvatarConfig={genderStyle:"masculine"|"feminine";skinColor:string;hairStyle:"short"|"curly"|"long"|"spiky"|"bob"|"ponytail"|"bun";hairColor:string;eyeColor:string;shirtColor:string;pantsColor:string;shoeColor:string;outfitStyle:"tee"|"hoodie"|"jacket"|"overalls";accessory:"none"|"cap"|"beanie"|"headphones"|"glasses"|"bow"|"crown"|"comet"|"leaf"|"star";accessoryColor:string};
export const DEFAULT_AVATAR_CONFIG:AvatarConfig={genderStyle:"masculine",skinColor:"#f5c49e",hairStyle:"short",hairColor:"#49352e",eyeColor:"#3b5273",shirtColor:"#ff875f",pantsColor:"#344b70",shoeColor:"#f7f8ff",outfitStyle:"tee",accessory:"cap",accessoryColor:"#ffd45c"};
export function buildAvatarModel(c:AvatarConfig,index=0){
 const a=new THREE.Group(),m=(color:string)=>new THREE.MeshStandardMaterial({color,roughness:.75});
 const skin=m(c.skinColor),hair=m(c.hairColor),shirt=m(c.shirtColor),pants=m(c.pantsColor),shoe=m(c.shoeColor),eye=m(c.eyeColor),accent=m(c.accessoryColor),dark=m("#34415f");
 const add=(g:THREE.BufferGeometry,mat:THREE.Material,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,mat);o.position.set(x,y,z);a.add(o);return o;};
 const torso=add(new THREE.CapsuleGeometry(.38,.52,5,12),shirt,0,1.02);torso.scale.set(c.genderStyle==="feminine"?.92:1,1,.76);
 if(c.outfitStyle==="hoodie"){add(new THREE.TorusGeometry(.27,.09,8,18,Math.PI),shirt,0,1.48,-.16).rotation.x=Math.PI;add(new THREE.BoxGeometry(.045,.42,.025),accent,0,1.03,.292);}
 if(c.outfitStyle==="jacket"){add(new THREE.CapsuleGeometry(.405,.53,5,12),accent,0,1.02,-.02).scale.set(1,.99,.74);add(new THREE.BoxGeometry(.05,.7,.03),dark,0,1.04,.29);}
 if(c.outfitStyle==="overalls"){add(new THREE.BoxGeometry(.38,.48,.09),m("#4c79b9"),0,.86,.29);for(const x of [-.2,.2])add(new THREE.BoxGeometry(.07,.48,.07),m("#4c79b9"),x,1.15,.25);}
 add(new THREE.SphereGeometry(.39,22,16),skin,0,1.78);
 const cap=add(new THREE.SphereGeometry(.405,20,14),hair,0,2.04,-.015);cap.scale.set(1.02,c.hairStyle==="curly"?.68:.5,1.02);
 if(c.hairStyle==="spiky"){cap.geometry.dispose();cap.geometry=new THREE.ConeGeometry(.43,.72,8);cap.position.y=2.18;cap.scale.set(1,.85,1);}
 if(["long","bob"].includes(c.hairStyle)){for(const x of [-1,1])add(new THREE.CapsuleGeometry(.13,c.hairStyle==="bob"?.25:.46,4,8),hair,x*.31,1.77,-.02);add(new THREE.CapsuleGeometry(.16,.38,4,8),hair,0,1.67,-.29);}
 if(c.hairStyle==="curly")for(const x of [-.25,-.08,.08,.25])add(new THREE.SphereGeometry(.14,10,8),hair,x,2.12,.02);
 if(c.hairStyle==="ponytail"){add(new THREE.CapsuleGeometry(.13,.42,4,8),hair,.34,1.83,-.3).rotation.z=-.35;add(new THREE.SphereGeometry(.15,10,8),hair,.34,2.04,-.3);}
 if(c.hairStyle==="bun")add(new THREE.SphereGeometry(.18,12,10),hair,0,2.32,-.25);
 for(const x of [-.145,.145]){add(new THREE.SphereGeometry(.047,12,10),eye,x,1.82,.355);add(new THREE.BoxGeometry(.12,.025,.025),hair,x,1.91,.35);}
 add(new THREE.SphereGeometry(.05,10,8),skin,0,1.72,.38);const smile=add(new THREE.TorusGeometry(.09,.018,6,14,Math.PI),dark,0,1.66,.36);smile.rotation.z=Math.PI;
 if(c.accessory==="cap"){const d=add(new THREE.SphereGeometry(.43,20,12,0,Math.PI*2,0,Math.PI/2),accent,0,2.12);d.scale.set(1.02,.72,.98);const b=add(new THREE.SphereGeometry(.34,16,8),accent,0,2.03,.29);b.scale.set(1,.16,.58);}
 if(c.accessory==="beanie"){const d=add(new THREE.SphereGeometry(.42,18,12),accent,0,2.08);d.scale.y=.75;add(new THREE.TorusGeometry(.38,.055,8,20),dark,0,1.99);add(new THREE.SphereGeometry(.09,10,8),accent,0,2.42);}
 if(c.accessory==="headphones"){const h=add(new THREE.TorusGeometry(.43,.055,8,24,Math.PI),dark,0,2.05);h.rotation.z=Math.PI;for(const x of [-.4,.4])add(new THREE.CapsuleGeometry(.09,.18,4,8),accent,x,1.82);}
 if(c.accessory==="glasses"){for(const x of [-.14,.14])add(new THREE.TorusGeometry(.105,.025,8,18),dark,x,1.82,.385);add(new THREE.BoxGeometry(.09,.025,.025),dark,0,1.82,.39);}
 if(c.accessory==="bow"){for(const x of [-.28,-.08]){const b=add(new THREE.SphereGeometry(.12,12,8),accent,x,2.08,.12);b.scale.set(1,.72,.45);}add(new THREE.SphereGeometry(.05,10,8),dark,-.18,2.08,.18);}
 if(c.accessory==="crown"){add(new THREE.CylinderGeometry(.29,.34,.12,20),accent,0,2.12);for(const x of [-.22,0,.22])add(new THREE.ConeGeometry(.1,.22,6),accent,x,2.27);}
 if(c.accessory==="comet"){const o=add(new THREE.TorusGeometry(.48,.035,7,24),accent,0,2.04);o.rotation.x=.5;add(new THREE.SphereGeometry(.12,12,10),accent,.42,2.24);}
 if(c.accessory==="leaf"){const l=add(new THREE.SphereGeometry(.17,12,10),accent,.29,2.18);l.scale.set(.55,1.45,.4);l.rotation.z=-.5;}
 if(c.accessory==="star")add(new THREE.IcosahedronGeometry(.18,0),accent,0,2.42);
 const arms:THREE.Group[]=[],legs:THREE.Group[]=[];
 for(const side of [-1,1]){const arm=new THREE.Group();arm.position.set(side*.38,1.32,0);const sleeve=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.43,4,8),shirt);sleeve.rotation.z=side*-.2;sleeve.position.y=-.22;arm.add(sleeve);const hand=new THREE.Mesh(new THREE.SphereGeometry(.14,12,10),skin);hand.position.set(side*.035,-.52,.02);arm.add(hand);a.add(arm);arms.push(arm);const leg=new THREE.Group();leg.position.set(side*.19,.48,0);const trouser=new THREE.Mesh(new THREE.CapsuleGeometry(.145,.42,4,8),pants);trouser.position.y=-.19;leg.add(trouser);const foot=new THREE.Mesh(new THREE.BoxGeometry(.28,.14,.42),shoe);foot.position.set(0,-.48,.09);leg.add(foot);a.add(leg);legs.push(leg);}
 a.userData.bobOffset=index*.7;a.userData.arms=arms;a.userData.legs=legs;return a;
}