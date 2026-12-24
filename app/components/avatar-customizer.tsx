"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { buildAvatarModel, DEFAULT_AVATAR_CONFIG, type AvatarConfig } from "./avatar-model";

const groups = {
  genderStyle: { label: "Gaya karakter", items: [["masculine", "🧑", "Maskulin"], ["feminine", "👧", "Feminin"]] },
  hairStyle: { label: "Model rambut", items: [["short", "✂️", "Pendek"], ["curly", "🌀", "Keriting"], ["long", "💇", "Panjang"], ["bob", "🌸", "Bob"], ["ponytail", "🎀", "Kuncir"], ["bun", "🍡", "Sanggul"], ["afro", "☁️", "Afro"], ["mohawk", "⚡", "Mohawk"], ["sidepart", "💈", "Belah samping"], ["twinbun", "🎀", "Dua sanggul"]] },
  outfitStyle: { label: "Model pakaian", items: [["tee", "👕", "Kaos"], ["hoodie", "🧥", "Hoodie"], ["jacket", "🥼", "Jaket"], ["overalls", "👖", "Overall"], ["varsity", "🏫", "Varsity"], ["dress", "👗", "Gaun"], ["spacesuit", "🚀", "Baju astronot"], ["robe", "🧙", "Jubah"]] },
  accessory: { label: "Aksesori kepala & wajah", items: [["none", "🙂", "Tanpa"], ["cap", "🧢", "Topi"], ["beanie", "🎿", "Kupluk"], ["headphones", "🎧", "Headphone"], ["glasses", "👓", "Kacamata"], ["bow", "🎀", "Pita"], ["crown", "👑", "Mahkota"], ["comet", "☄️", "Komet"], ["leaf", "🍃", "Daun"], ["star", "⭐", "Bintang"]] },
  wearable: { label: "Aksesori tambahan", items: [["none", "➖", "Tanpa"], ["scarf", "🧣", "Syal"], ["backpack", "🎒", "Ransel"], ["wings", "🪽", "Sayap"], ["necklace", "📿", "Kalung"], ["armband", "💪", "Gelang lengan"], ["utility-belt", "🧰", "Sabuk alat"]] },
} as const;
const colors = {
  skinColor: { label: "Warna kulit", items: [["#f5c49e", "Madu"], ["#e8ae83", "Hangat"], ["#c9875d", "Sawo matang"], ["#75452f", "Cokelat"]] },
  hairColor: { label: "Warna rambut", items: [["#49352e", "Cokelat"], ["#211b25", "Hitam"], ["#b87942", "Karamel"], ["#d9d4ca", "Perak"], ["#315b48", "Hijau"], ["#40365f", "Ungu"]] },
  eyeColor: { label: "Warna mata", items: [["#3b5273", "Biru"], ["#2f795e", "Hijau"], ["#553b86", "Ungu"], ["#6b4939", "Cokelat"]] },
  shirtColor: { label: "Warna atasan", items: [["#ff875f", "Jingga"], ["#4f9cff", "Biru"], ["#39bd83", "Hijau"], ["#a27aff", "Ungu"], ["#f05f9b", "Merah muda"], ["#ffd45c", "Kuning"], ["#ffffff", "Putih"], ["#344b70", "Navy"]] },
  pantsColor: { label: "Warna bawahan", items: [["#344b70", "Navy"], ["#4c5d7d", "Biru abu"], ["#684b83", "Ungu"], ["#34745f", "Hijau"], ["#e58b52", "Tanah"], ["#343b4a", "Arang"]] },
  shoeColor: { label: "Warna sepatu", items: [["#f7f8ff", "Putih"], ["#ffd45c", "Kuning"], ["#ff875f", "Jingga"], ["#344b70", "Navy"], ["#343b4a", "Hitam"]] },
  accessoryColor: { label: "Warna aksesori", items: [["#ffd45c", "Emas"], ["#ff7e9f", "Merah muda"], ["#4f9cff", "Biru"], ["#39bd83", "Hijau"], ["#ffffff", "Putih"], ["#a27aff", "Ungu"]] },
} as const;

type GroupKey = keyof typeof groups;
type ColorKey = keyof typeof colors;
type TabKey = "character" | "clothing" | "accessories";
const tabs: { id: TabKey; label: string; groups: GroupKey[]; colors: ColorKey[] }[] = [
  { id: "character", label: "Karakter", groups: ["genderStyle", "hairStyle"], colors: ["skinColor", "hairColor", "eyeColor"] },
  { id: "clothing", label: "Pakaian", groups: ["outfitStyle"], colors: ["shirtColor", "pantsColor", "shoeColor"] },
  { id: "accessories", label: "Aksesori", groups: ["accessory", "wearable"], colors: ["accessoryColor"] },
];

function Preview({ config }: { config: AvatarConfig }) {
  const host = useRef<HTMLDivElement>(null);
  const rotation = useRef(0);
  const drag = useRef<{ x: number; pointerId: number } | null>(null);
  const signature = JSON.stringify(config);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      element.textContent = "Pratinjau 3D tidak tersedia. Pilihan tetap dapat disimpan.";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const width = element.clientWidth || 260, height = element.clientHeight || 260;
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 30);
    camera.position.set(0, 2.15, 7.6);
    camera.lookAt(0, 1.35, 0);
    scene.add(new THREE.HemisphereLight("#fff", "#607c9b", 2));
    const light = new THREE.DirectionalLight("#fff0d5", 2.2);
    light.position.set(-3, 5, 5);
    scene.add(light);
    const avatar = buildAvatarModel(config);
    scene.add(avatar);
    const platform = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.16, 1.65), new THREE.MeshStandardMaterial({ color: "#8bd9c0" }));
    platform.position.y = -0.08;
    scene.add(platform);

    let frame = 0, alive = true;
    const observer = new ResizeObserver(() => {
      if (!element.clientWidth || !element.clientHeight) return;
      camera.aspect = element.clientWidth / element.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(element.clientWidth, element.clientHeight);
    });
    observer.observe(element);
    const animate = () => {
      if (!alive) return;
      frame = requestAnimationFrame(animate);
      avatar.rotation.y = rotation.current;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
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
  }, [signature]);
  return (
    <div className="avatar-preview-interactive">
      <div className="avatar-preview-3d" ref={host} role="group" aria-label="Pratinjau avatar 3D. Geser kiri atau kanan untuk memutar." style={{ touchAction: "pan-y", cursor: "grab" }}
        onPointerDown={(event) => { drag.current = { x: event.clientX, pointerId: event.pointerId }; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={(event) => { if (!drag.current || drag.current.pointerId !== event.pointerId) return; rotation.current += (event.clientX - drag.current.x) * 0.012; drag.current.x = event.clientX; }}
        onPointerUp={(event) => { if (drag.current?.pointerId === event.pointerId) drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      />
      <div className="avatar-preview-controls" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, padding: "8px 0" }}>
        <button type="button" aria-label="Putar avatar ke kiri" onClick={() => { rotation.current -= Math.PI / 4; }}>↶ Putar</button>
        <button type="button" aria-label="Kembalikan arah avatar" onClick={() => { rotation.current = 0; }}>Tampak depan</button>
        <button type="button" aria-label="Putar avatar ke kanan" onClick={() => { rotation.current += Math.PI / 4; }}>Putar ↷</button>
      </div>
    </div>
  );
}

export default function AvatarCustomizer({ initialConfig }: { initialConfig: AvatarConfig }) {
  const [config, setConfig] = useState<AvatarConfig>({ ...DEFAULT_AVATAR_CONFIG, ...initialConfig });
  const [activeTab, setActiveTab] = useState<TabKey>("character");
  const update = (key: keyof AvatarConfig, value: string) => setConfig((current) => ({ ...current, [key]: value }));
  const randomize = () => {
    const next = { ...config };
    (Object.keys(groups) as GroupKey[]).forEach((key) => {
      const options = groups[key].items;
      next[key] = options[Math.floor(Math.random() * options.length)][0] as never;
    });
    (Object.keys(colors) as ColorKey[]).forEach((key) => {
      const options = colors[key].items;
      next[key] = options[Math.floor(Math.random() * options.length)][0] as never;
    });
    setConfig(next);
  };
  const active = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div className="avatar-studio">
      {Object.entries(config).map(([key, value]) => <input key={key} type="hidden" name={key} value={value} />)}
      <div className="avatar-preview-wrap">
        <Preview config={config} />
        <span>AVATAR VOXEL · PRATINJAU LANGSUNG</span>
      </div>
      <div className="avatar-studio-actions">
        <button type="button" onClick={randomize}>🎲 Acak gaya</button>
        <button type="button" onClick={() => setConfig({ ...DEFAULT_AVATAR_CONFIG })}>↺ Mulai ulang</button>
      </div>
      <p className="avatar-studio-hint">Pilih tab untuk mengubah karakter, pakaian, atau aksesori.</p>
      <div className="avatar-studio-tabs" role="tablist" aria-label="Kategori kustomisasi avatar">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" role="tab" aria-selected={activeTab === tab.id} className={activeTab === tab.id ? "active" : ""} onClick={() => setActiveTab(tab.id)}>{tab.label}</button>
        ))}
      </div>
      <div className="avatar-studio-panel" role="tabpanel">
        {active.groups.map((key) => (
          <section className="avatar-choice-section" key={key}>
            <h3>{groups[key].label}</h3>
            <div className="avatar-choice-cards">
              {groups[key].items.map(([value, icon, label]) => (
                <button type="button" key={value} className={config[key] === value ? "avatar-choice-card selected" : "avatar-choice-card"} aria-pressed={config[key] === value} onClick={() => update(key, value)}>
                  <span className="avatar-choice-icon">{icon}</span><span>{label}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
        {active.colors.map((key) => (
          <section className="avatar-choice-section" key={key}>
            <h3>{colors[key].label}</h3>
            <div className="avatar-color-options">
              {colors[key].items.map(([value, label]) => (
                <button type="button" key={value} className={config[key] === value ? "avatar-color-choice selected" : "avatar-color-choice"} aria-label={label} aria-pressed={config[key] === value} onClick={() => update(key, value)}>
                  <span style={{ backgroundColor: value }} /><small>{label}</small>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
