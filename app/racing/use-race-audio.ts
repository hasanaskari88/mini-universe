"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type EffectName = "coin" | "hit" | "gate" | "boost" | "correct" | "wrong" | "finish" | "start";

class RaceAudioEngine {
  private context: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicStep = 0;

  unlock() {
    if (typeof window === "undefined") return;
    this.context ??= new window.AudioContext();
    if (this.context.state === "suspended") void this.context.resume();
  }

  private tone(frequency: number, duration: number, type: OscillatorType = "sine", volume = 0.08, delay = 0, endFrequency?: number) {
    if (!this.context) return;
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(Math.max(1, frequency), now);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume), now + Math.min(0.025, duration / 4));
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  play(name: EffectName) {
    if (!this.context || this.context.state !== "running") return;
    switch (name) {
      case "coin":
        this.tone(988, 0.12, "sine", 0.11);
        this.tone(1319, 0.16, "sine", 0.09, 0.07);
        break;
      case "hit":
        this.tone(150, 0.28, "sawtooth", 0.12, 0, 75);
        break;
      case "gate":
        this.tone(330, 0.12, "triangle", 0.07);
        this.tone(494, 0.16, "triangle", 0.07, 0.09);
        break;
      case "boost":
        [440, 587, 784].forEach((note, i) => this.tone(note, 0.2, "triangle", 0.09, i * 0.055));
        break;
      case "correct":
        [523, 659, 784, 1047].forEach((note, i) => this.tone(note, 0.22, "triangle", 0.1, i * 0.075));
        break;
      case "wrong":
        this.tone(190, 0.3, "sawtooth", 0.08, 0, 125);
        break;
      case "finish":
        [523, 523, 659, 784, 1047].forEach((note, i) => this.tone(note, 0.34, "triangle", 0.1, [0, 0.12, 0.3, 0.48, 0.68][i]));
        break;
      case "start":
        [392, 523, 659].forEach((note, i) => this.tone(note, 0.18, "triangle", 0.08, i * 0.09));
        break;
    }
  }

  startMusic() {
    if (!this.context || this.musicTimer !== null || this.context.state !== "running") return;
    const melody = [392, 494, 587, 494, 440, 523, 659, 523, 392, 494, 587, 784, 659, 587, 494, 440];
    this.musicStep = 0;
    const tick = () => {
      const note = melody[this.musicStep % melody.length];
      this.tone(note, 0.19, "triangle", 0.025);
      if (this.musicStep % 4 === 0) this.tone(note / 2, 0.25, "sine", 0.035);
      this.musicStep += 1;
    };
    tick();
    this.musicTimer = window.setInterval(tick, 230);
  }

  stopMusic() {
    if (this.musicTimer !== null) window.clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  dispose() {
    this.stopMusic();
    if (this.context && this.context.state !== "closed") void this.context.close();
    this.context = null;
  }
}

type Preferences = { effects?: boolean; music?: boolean };

export function useRaceAudio() {
  const engine = useRef<RaceAudioEngine | null>(null);
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [ready, setReady] = useState(false);

  const getEngine = useCallback(() => {
    engine.current ??= new RaceAudioEngine();
    return engine.current;
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("grisan-circuit-audio");
      if (saved) {
        const preferences = JSON.parse(saved) as Preferences;
        setEffectsEnabled(preferences.effects !== false);
        setMusicEnabled(preferences.music !== false);
      }
    } catch {
      // Audio remains enabled by default if storage is unavailable.
    }
    setReady(true);
    return () => engine.current?.dispose();
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem("grisan-circuit-audio", JSON.stringify({ effects: effectsEnabled, music: musicEnabled }));
    } catch {
      // Preferences still work for this session when storage is unavailable.
    }
  }, [effectsEnabled, musicEnabled, ready]);

  const unlock = useCallback(() => getEngine().unlock(), [getEngine]);
  const play = useCallback((name: EffectName) => {
    if (effectsEnabled) getEngine().play(name);
  }, [effectsEnabled, getEngine]);

  const toggleEffects = useCallback(() => {
    setEffectsEnabled(current => {
      if (!current) getEngine().unlock();
      return !current;
    });
  }, [getEngine]);

  const toggleMusic = useCallback(() => {
    setMusicEnabled(current => {
      if (!current) getEngine().unlock();
      return !current;
    });
  }, [getEngine]);

  const startMusic = useCallback(() => getEngine().startMusic(), [getEngine]);
  const stopMusic = useCallback(() => engine.current?.stopMusic(), []);

  return { effectsEnabled, musicEnabled, unlock, play, toggleEffects, toggleMusic, startMusic, stopMusic };
}
