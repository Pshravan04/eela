"use client";

/**
 * EELA SoundController
 *
 * Architectural audio controller designed for studio-recorded luxury stems
 * (when provided in /public/audio/*.mp3) with restrained, low-pass-filtered
 * Web Audio synthesis as clearly identified temporary placeholders.
 *
 * Browser Audio Rule: Audio remains muted (SOUND OFF) until explicitly enabled
 * by the visitor via the SoundToggle control.
 */

export type EelaSoundEvent =
  | "intro"
  | "gold-formation"
  | "ring-forming"
  | "crown-assembly"
  | "diamond-setting"
  | "final-polish"
  | "hero-reveal"
  | "hover"
  | "click"
  | "add-to-cart"
  | "wishlist"
  | "drawer-open"
  | "drawer-close";

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;

function ensureAudio(): { ctx: AudioContext; master: GainNode } | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.7;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  if (!masterGain) return null;
  return { ctx: audioCtx, master: masterGain };
}

export function unlockAudio() {
  ensureAudio();
}

function playSoftVoice(
  freq: number,
  duration: number,
  volume: number,
  delay = 0,
  type: OscillatorType = "sine",
  endFreq?: number,
  cutoff = 2200
) {
  const nodes = ensureAudio();
  if (!nodes || nodes.ctx.state !== "running") return;

  const { ctx, master } = nodes;
  const start = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
  }

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, start);
  filter.Q.value = 0.7;

  const attack = Math.min(0.035, duration * 0.25);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(master);

  osc.start(start);
  osc.stop(start + duration + 0.03);
}

export function playSoundEvent(event: EelaSoundEvent) {
  switch (event) {
    case "intro":
      // Quiet warm tonal atmosphere
      playSoftVoice(220, 1.4, 0.015, 0, "sine", undefined, 900);
      playSoftVoice(329.63, 1.2, 0.01, 0.15, "sine", undefined, 1200);
      break;
    case "gold-formation":
      // Restrained low-frequency warmth + delicate metallic shimmer
      playSoftVoice(196, 1.1, 0.016, 0, "sine", 246.94, 850);
      playSoftVoice(783.99, 0.65, 0.009, 0.18, "sine", 880, 1800);
      break;
    case "ring-forming":
      // Subtle metallic shaping & precision texture
      playSoftVoice(293.66, 0.7, 0.014, 0, "triangle", 329.63, 1100);
      playSoftVoice(587.33, 0.5, 0.011, 0.12, "sine", undefined, 1600);
      break;
    case "crown-assembly":
      // Delicate metallic contact & precision click
      playSoftVoice(440, 0.12, 0.018, 0, "triangle", 220, 1400);
      playSoftVoice(880, 0.35, 0.012, 0.06, "sine", undefined, 1900);
      break;
    case "diamond-setting":
      // Tiny crystalline accent
      playSoftVoice(1046.5, 0.55, 0.014, 0, "sine", undefined, 2400);
      playSoftVoice(1567.98, 0.65, 0.01, 0.08, "sine", undefined, 2600);
      break;
    case "final-polish":
      // Soft polishing sheen + shimmering tonal accent
      playSoftVoice(392, 0.85, 0.014, 0, "sine", 523.25, 1400);
      playSoftVoice(783.99, 0.75, 0.011, 0.14, "sine", undefined, 2000);
      break;
    case "hero-reveal":
      // Warm cinematic resolution chord
      playSoftVoice(523.25, 0.9, 0.016, 0, "sine", undefined, 1800);
      playSoftVoice(659.25, 0.95, 0.014, 0.07, "sine", undefined, 2000);
      playSoftVoice(987.77, 1.1, 0.014, 0.14, "sine", undefined, 2200);
      break;
    case "hover":
      playSoftVoice(987.77, 0.1, 0.009, 0, "sine", 1174.66, 1800);
      break;
    case "click":
      playSoftVoice(320, 0.05, 0.02, 0, "triangle", 150, 1200);
      break;
    case "add-to-cart":
      playSoftVoice(659.25, 0.34, 0.022, 0, "sine", undefined, 2000);
      playSoftVoice(830.61, 0.38, 0.018, 0.07, "sine", undefined, 2100);
      playSoftVoice(987.77, 0.46, 0.02, 0.14, "sine", undefined, 2200);
      break;
    case "wishlist":
      playSoftVoice(880, 0.28, 0.018, 0, "sine", undefined, 2100);
      playSoftVoice(1318.5, 0.36, 0.014, 0.06, "sine", undefined, 2400);
      break;
    case "drawer-open":
      playSoftVoice(392, 0.22, 0.014, 0, "sine", 587.33, 1600);
      break;
    case "drawer-close":
      playSoftVoice(523.25, 0.18, 0.012, 0, "sine", 349.23, 1400);
      break;
  }
}

// Backwards-compatible named helpers
export const playHoverSound = () => playSoundEvent("hover");
export const playClickSound = () => playSoundEvent("click");
export const playAddToBagSound = () => playSoundEvent("add-to-cart");
export const playWishlistSound = () => playSoundEvent("wishlist");
export const playDrawerSound = (opening = true) =>
  playSoundEvent(opening ? "drawer-open" : "drawer-close");
export const playRevealSound = () => playSoundEvent("hero-reveal");
