export type UniverseGame = {
  id: string;
  href: string;
  title: string;
  subtitle: string;
  description: string;
  emoji: string;
  theme: "jungle" | "circus" | "space" | "ocean" | "school";
  tag: string;
  enabled: boolean;
};

// To add a standalone HTML game: place the file in public/games/ and add one entry here.
// Keep IDs stable; future score integration can attach to this ID without changing the hub.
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
    enabled: true,
  },
];
