const NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
function context() {
  if (typeof window === "undefined") return null;
  const AudioContextCtor = (window as unknown as {AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext}).AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
  if (!AudioContextCtor) return null;
  try { return new AudioContextCtor(); } catch { return null; }
}
export function playMissionSound(kind = "correct") {
  const ctx = context();
  if (!ctx) return;
  void ctx.resume();
  const now = ctx.currentTime;
  const frequencies = kind === "incorrect" ? [196, 155.56] : kind === "checkpoint" ? [659.25, 880] : [523.25, 659.25, 783.99];
  frequencies.forEach((frequency, index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, now + index * 0.09);
    gain.gain.exponentialRampToValueAtTime(0.075, now + index * 0.09 + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.19);
    oscillator.connect(gain); gain.connect(ctx.destination);
    oscillator.start(now + index * 0.09); oscillator.stop(now + index * 0.09 + 0.2);
  });
  window.setTimeout(() => { void ctx.close().catch(() => {}); }, 900);
}
export function startMissionMusic() {
  const ctx = context();
  if (!ctx) return () => {};
  void ctx.resume();
  let step = 0;
  let stopped = false;
  const playNote = () => {
    if (stopped) return;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = NOTES[step % NOTES.length];
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.018, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
    oscillator.connect(gain); gain.connect(ctx.destination);
    oscillator.start(now); oscillator.stop(now + 0.48);
    step += 1;
  };
  playNote();
  const timer = window.setInterval(playNote, 520);
  return () => {
    stopped = true;
    window.clearInterval(timer);
    void ctx.close().catch(() => {});
  };
}
