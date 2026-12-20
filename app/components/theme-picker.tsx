"use client";

import { useEffect, useState } from "react";

const themes = [
  { id: "candy", label: "Candy", emoji: "🍬" },
  { id: "space", label: "Space", emoji: "🪐" },
  { id: "jungle", label: "Jungle", emoji: "🌿" },
  { id: "ocean", label: "Ocean", emoji: "🐳" }
] as const;

type ThemeId = (typeof themes)[number]["id"];

export default function ThemePicker() {
  const [theme, setTheme] = useState<ThemeId>("candy");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="theme-picker" aria-label="Pilih tema tampilan">
      <span className="theme-picker-label">Pilih dunia</span>
      <div className="theme-options">
        {themes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={theme === item.id ? "theme-option active" : "theme-option"}
            aria-pressed={theme === item.id}
            onClick={() => setTheme(item.id)}
            title={`Tema ${item.label}`}
          >
            <span aria-hidden="true">{item.emoji}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
