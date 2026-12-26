export type GamePlayMode = "solo" | "cooperative" | "turn-based";
export type GameLaunchMode = "standalone" | "room";
export type GameResultPolicy = "local-only" | "record-on-finish";

export type UniverseGame = {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  theme: "jungle" | "circus" | "space" | "ocean" | "school";
  tag: string;
  playMode: GamePlayMode;
  launchMode: GameLaunchMode;
  resultPolicy: GameResultPolicy;
  enabled: boolean;
};

// To add a standalone HTML game: place the file in public/games/ and add one entry.
// Room games reuse the Lounge room/channel; never create a second room backend.
// Keep IDs stable because the result ledger and game URLs refer to them.
export const universeGames: UniverseGame[] = [
  {
    id: "dikejar-macan",
    href: "/games/dikejar-macan.html",
    title: "Dikejar Macan",
    subtitle: "3D Runner & Kuis",
    description: "Lari, hindari rintangan, dan selesaikan tantangan kuis sambil dikejar macan.",
    emoji: "🐯",
    theme: "jungle",
    tag: "PETUALANGAN",
    playMode: "solo",
    launchMode: "standalone",
    resultPolicy: "record-on-finish",
    enabled: true,
  },
  {
    id: "charlie-sirkus-3d",
    href: "/games/sirkus-3d.html",
    title: "Charlie Sirkus 3D",
    subtitle: "Perkalian Dasar",
    description: "Masuk ke arena sirkus, lewati rintangan, dan latih perkalian dasar.",
    emoji: "🎪",
    theme: "circus",
    tag: "MATEMATIKA",
    playMode: "solo",
    launchMode: "standalone",
    resultPolicy: "record-on-finish",
    enabled: true,
  },
  {
    id: "tarik-tambang-3d",
    href: "/games/tarik-tambang-3d.html",
    title: "Tarik Tambang 3D",
    subtitle: "Rebutan Kuis Dua Tim",
    description: "Dua tim berebut menjawab soal matematika untuk menarik tali menuju garis lawan.",
    emoji: "🪢",
    theme: "school",
    tag: "REBUTAN TIM",
    playMode: "cooperative",
    launchMode: "standalone",
    resultPolicy: "local-only",
    enabled: true,
  },
  {
    id: "serpentine-3d",
    href: "/games/serpentine-3d.html",
    title: "Serpentine 3D",
    subtitle: "Ular Matematika",
    description: "Jelajahi taman 3D, makan apel, dan jawab kuis matematika untuk menambah panjang ular.",
    emoji: "🐍",
    theme: "jungle",
    tag: "MATEMATIKA",
    playMode: "solo",
    launchMode: "standalone",
    resultPolicy: "local-only",
    enabled: true,
  },
  {
    id: "tantangan-ingatan",
    href: "/games/tantangan-ingatan.html",
    title: "Tantangan Ingatan",
    subtitle: "Pasangkan Perkalian & Pembagian",
    description: "Buka kartu dan cocokkan operasi matematika dengan hasilnya dalam permainan ingatan yang santai.",
    emoji: "🧠",
    theme: "school",
    tag: "MATEMATIKA",
    playMode: "solo",
    launchMode: "standalone",
    resultPolicy: "local-only",
    enabled: true,
  },
];