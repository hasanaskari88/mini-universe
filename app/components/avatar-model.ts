import * as THREE from "three";

export type AvatarConfig = {
  genderStyle: "masculine" | "feminine";
  skinColor: string;
  hairStyle: "short" | "curly" | "long" | "spiky" | "bob" | "ponytail" | "bun" | "afro" | "mohawk" | "sidepart" | "twinbun";
  hairColor: string;
  eyeColor: string;
  shirtColor: string;
  pantsColor: string;
  shoeColor: string;
  outfitStyle: "tee" | "hoodie" | "jacket" | "overalls" | "varsity" | "dress" | "spacesuit" | "robe";
  accessory: "none" | "cap" | "beanie" | "headphones" | "glasses" | "bow" | "crown" | "comet" | "leaf" | "star";
  accessoryColor: string;\n  wearable?: "none" | "scarf" | "backpack" | "wings" | "necklace" | "armband" | "utility-belt";
};

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  genderStyle: "masculine", skinColor: "#f5c49e", hairStyle: "short",
  hairColor: "#49352e", eyeColor: "#3b5273", shirtColor: "#ff875f",
  pantsColor: "#344b70", shoeColor: "#f7f8ff", outfitStyle: "tee",
  accessory: "cap", accessoryColor: "#ffd45c", wearable: "none",
};

// Low-poly voxel character: shared by the editor preview and Lounge scene.
export function buildAvatarModel(c: AvatarConfig, index = 0) {
  const root = new THREE.Group();
  const mat = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.78 });
  const skin = mat(c.skinColor), hair = mat(c.hairColor), shirt = mat(c.shirtColor);
  const pants = mat(c.pantsColor), shoes = mat(c.shoeColor), eyes = mat(c.eyeColor);
  const accent = mat(c.accessoryColor), dark = mat("#34415f");
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  };
  const block = (w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0) =>
    add(new THREE.BoxGeometry(w, h, d), material, x, y, z);

  // Legs are separate groups so the Lounge idle/walk animation remains compatible.
  const legs: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * (c.genderStyle === "feminine" ? 0.17 : 0.19), 0.53, 0);
    const trousers = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.58, 0.34), pants);
    trousers.position.y = -0.18;
    leg.add(trousers);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.48), shoes);
    foot.position.set(0, -0.53, 0.075);
    leg.add(foot);
    root.add(leg);
    legs.push(leg);
  }

  // Torso and complete outfit silhouette.
  block(c.genderStyle === "feminine" ? 0.68 : 0.72, 0.78, 0.42, shirt, 0, 1.12, 0);
  if (c.outfitStyle === "hoodie") {
    block(0.43, 0.23, 0.16, shirt, 0, 1.61, -0.17); // hood behind neck
    block(0.46, 0.22, 0.035, accent, 0, 0.93, 0.23); // front pocket
    block(0.035, 0.42, 0.025, dark, 0, 1.18, 0.226);
  }
  if (c.outfitStyle === "jacket") {
    block(0.16, 0.76, 0.055, accent, -0.25, 1.12, 0.23);
    block(0.16, 0.76, 0.055, accent, 0.25, 1.12, 0.23);
    block(0.035, 0.7, 0.035, dark, 0, 1.12, 0.26);
  }
  if (c.outfitStyle === "varsity") {
    block(0.18, 0.76, 0.06, accent, -0.25, 1.12, 0.23);
    block(0.18, 0.76, 0.06, accent, 0.25, 1.12, 0.23);
    block(0.045, 0.7, 0.04, dark, 0, 1.12, 0.27);
    block(0.76, 0.08, 0.45, accent, 0, 1.48, 0);
  }
  if (c.outfitStyle === "dress") {
    block(0.82, 0.52, 0.5, shirt, 0, 0.58, 0);
    block(0.84, 0.08, 0.52, accent, 0, 0.83, 0);
  }
  if (c.outfitStyle === "spacesuit") {
    block(0.5, 0.48, 0.06, accent, 0, 1.12, 0.24);
    block(0.16, 0.16, 0.04, dark, 0, 1.14, 0.28);
    for (const side of [-1, 1]) block(0.16, 0.2, 0.46, accent, side * 0.3, 1.42, 0);
  }
  if (c.outfitStyle === "robe") {
    block(0.18, 0.78, 0.08, accent, -0.25, 1.12, 0.23);
    block(0.18, 0.78, 0.08, accent, 0.25, 1.12, 0.23);
    block(0.5, 0.1, 0.06, accent, 0, 0.91, 0.25);
  }
  if (c.outfitStyle === "overalls") {
    block(0.49, 0.43, 0.08, mat("#4c79b9"), 0, 0.96, 0.245);
    block(0.09, 0.34, 0.075, mat("#4c79b9"), -0.19, 1.34, 0.23);
    block(0.09, 0.34, 0.075, mat("#4c79b9"), 0.19, 1.34, 0.23);
    block(0.055, 0.055, 0.025, accent, -0.19, 1.25, 0.28);
    block(0.055, 0.055, 0.025, accent, 0.19, 1.25, 0.28);
  }

  // Head, neck and face use square geometry for a consistent Roblox/voxel read.
  block(0.22, 0.18, 0.2, skin, 0, 1.59, 0);
  block(0.72, 0.72, 0.64, skin, 0, 2.02, 0);
  for (const side of [-1, 1]) {
    block(0.075, 0.075, 0.035, eyes, side * 0.16, 2.08, 0.337);
    block(0.1, 0.025, 0.035, hair, side * 0.16, 2.2, 0.34);
  }
  block(0.07, 0.055, 0.035, skin, 0, 1.94, 0.34);
  block(0.18, 0.025, 0.025, dark, 0, 1.82, 0.34);

  // Hair styles are all rounded-off voxel blocks; legacy "spiky" saves render as short hair.
  const cap = block(0.78, 0.2, 0.7, hair, 0, 2.43, -0.01);
  block(0.78, 0.12, 0.16, hair, 0, 2.31, 0.28);
  if (c.hairStyle === "curly") {
    for (const x of [-0.28, -0.1, 0.1, 0.28]) block(0.18, 0.18, 0.18, hair, x, 2.53, 0.12);
  }
  if (c.hairStyle === "long" || c.hairStyle === "bob") {
    const length = c.hairStyle === "long" ? 0.68 : 0.36;
    for (const x of [-0.31, 0.31]) block(0.16, length, 0.62, hair, x, 2.08 - length / 2, -0.02);
    if (c.hairStyle === "long") block(0.58, 0.2, 0.16, hair, 0, 1.72, -0.2);
  }
  if (c.hairStyle === "ponytail") {
    block(0.18, 0.48, 0.2, hair, 0.38, 2.03, -0.34);
    block(0.22, 0.2, 0.22, accent, 0.38, 2.27, -0.34);
  }
  if (c.hairStyle === "bun") block(0.25, 0.22, 0.25, hair, 0, 2.64, -0.22);
  if (c.hairStyle === "afro") {
    for (const x of [-0.3, -0.1, 0.1, 0.3]) for (const z of [-0.18, 0.08]) block(0.2, 0.2, 0.2, hair, x, 2.53, z);
    block(0.76, 0.18, 0.66, hair, 0, 2.45, -0.02);
  }
  if (c.hairStyle === "mohawk") {
    block(0.18, 0.34, 0.62, hair, 0, 2.58, -0.02);
    block(0.18, 0.18, 0.2, hair, 0, 2.79, -0.02);
  }
  if (c.hairStyle === "sidepart") {
    block(0.42, 0.12, 0.58, hair, -0.17, 2.52, 0.02);
    block(0.18, 0.1, 0.3, hair, 0.2, 2.48, 0.12);
  }
  if (c.hairStyle === "twinbun") {
    for (const x of [-0.28, 0.28]) {
      block(0.24, 0.22, 0.24, hair, x, 2.62, -0.16);
      block(0.12, 0.08, 0.12, accent, x, 2.73, -0.16);
    }
  }
  // "spiky" is deliberately a short block haircut for old saved profiles.
  if (c.hairStyle === "spiky") cap.scale.set(1, 0.8, 1);

  // Arms include full sleeves and hands; style changes affect sleeves as well as torso.
  const arms: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * (c.genderStyle === "feminine" ? 0.41 : 0.43), 1.37, 0);
    const sleeveMaterial = c.outfitStyle === "jacket" ? accent : shirt;
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.58, 0.34), sleeveMaterial);
    sleeve.position.y = -0.24;
    arm.add(sleeve);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.24), skin);
    hand.position.set(side * 0.015, -0.61, 0.015);
    arm.add(hand);
    root.add(arm);
    arms.push(arm);
  }

  // Optional second slot: wearable accessories can combine with head/face accessories.\n  const wearable = c.wearable ?? "none";\n  if (wearable === "backpack") {\n    block(0.48, 0.55, 0.2, accent, 0, 1.13, -0.31);\n    block(0.12, 0.62, 0.12, dark, -0.29, 1.13, -0.19);\n    block(0.12, 0.62, 0.12, dark, 0.29, 1.13, -0.19);\n  }\n  if (wearable === "wings") {\n    for (const side of [-1, 1]) {\n      const wing = block(0.42, 0.56, 0.1, accent, side * 0.48, 1.4, -0.29);\n      wing.rotation.z = side * -0.28;\n      block(0.22, 0.22, 0.1, accent, side * 0.62, 1.67, -0.28);\n    }\n  }\n  if (wearable === "scarf") {\n    block(0.5, 0.13, 0.48, accent, 0, 1.58, 0.02);\n    block(0.13, 0.42, 0.08, accent, 0.18, 1.34, 0.25);\n  }\n  if (wearable === "necklace") {\n    block(0.36, 0.06, 0.06, accent, 0, 1.55, 0.25);\n    block(0.1, 0.13, 0.06, accent, 0, 1.43, 0.27);\n  }\n  if (wearable === "armband") {\n    for (const side of [-1, 1]) block(0.27, 0.09, 0.36, accent, side * 0.43, 1.26, 0);\n  }\n  if (wearable === "utility-belt") {\n    block(0.76, 0.12, 0.48, accent, 0, 0.78, 0);\n    block(0.13, 0.16, 0.08, dark, 0.25, 0.78, 0.27);\n  }\n\n  // Accessories sit on the block head and stay inside its silhouette.
  if (c.accessory === "cap") {
    block(0.82, 0.12, 0.76, accent, 0, 2.53, 0);
    block(0.9, 0.08, 0.38, accent, 0, 2.45, 0.29);
  }
  if (c.accessory === "beanie") {
    block(0.78, 0.25, 0.68, accent, 0, 2.52, 0);
    block(0.8, 0.09, 0.7, dark, 0, 2.39, 0);
    block(0.14, 0.12, 0.14, accent, 0, 2.7, -0.02);
  }
  if (c.accessory === "headphones") {
    block(0.12, 0.48, 0.14, dark, -0.4, 2.15, 0);
    block(0.12, 0.48, 0.14, dark, 0.4, 2.15, 0);
    block(0.14, 0.22, 0.18, accent, -0.42, 2.02, 0.02);
    block(0.14, 0.22, 0.18, accent, 0.42, 2.02, 0.02);
    block(0.76, 0.1, 0.12, dark, 0, 2.45, -0.2);
  }
  if (c.accessory === "glasses") {
    for (const side of [-1, 1]) {
      const lens = add(new THREE.BoxGeometry(0.22, 0.14, 0.035), dark, side * 0.15, 2.08, 0.37);
      lens.material = dark;
      block(0.08, 0.035, 0.035, accent, side * 0.15, 2.08, 0.395);
    }
    block(0.12, 0.035, 0.035, dark, 0, 2.08, 0.37);
  }
  if (c.accessory === "bow") {
    block(0.19, 0.16, 0.08, accent, -0.23, 2.5, 0.22);
    block(0.19, 0.16, 0.08, accent, -0.04, 2.5, 0.22);
    block(0.07, 0.07, 0.08, dark, -0.14, 2.5, 0.28);
  }
  if (c.accessory === "crown") {
    block(0.48, 0.1, 0.32, accent, 0, 2.48, 0);
    for (const x of [-0.18, 0, 0.18]) block(0.1, 0.18, 0.1, accent, x, 2.61, 0);
  }
  if (c.accessory === "comet") {
    block(0.12, 0.44, 0.12, accent, 0.38, 2.52, 0.12);
    block(0.2, 0.12, 0.12, accent, 0.38, 2.76, 0.12);
  }
  if (c.accessory === "leaf") {
    const leaf = block(0.16, 0.32, 0.1, accent, 0.3, 2.57, 0.08);
    leaf.rotation.z = -0.35;
  }
  if (c.accessory === "star") block(0.22, 0.22, 0.12, accent, 0, 2.69, 0.12);

  root.userData.bobOffset = index * 0.7;
  root.userData.arms = arms;
  root.userData.legs = legs;
  return root;
}
