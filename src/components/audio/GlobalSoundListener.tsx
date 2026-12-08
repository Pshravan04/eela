"use client";

import { useEffect, useRef } from "react";
import { useEelaStore } from "@/store/useStore";
import { playClickSound, playHoverSound, unlockAudio } from "@/lib/sound";

export function GlobalSoundListener() {
  const soundEnabled = useEelaStore((s) => s.soundEnabled);
  const lastHoverEl = useRef<EventTarget | null>(null);
  const lastHoverTime = useRef<number>(0);

  useEffect(() => {
    const handleUnlock = () => unlockAudio();
    window.addEventListener("pointerdown", handleUnlock, { once: true, passive: true });
    window.addEventListener("keydown", handleUnlock, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", handleUnlock);
      window.removeEventListener("keydown", handleUnlock);
    };
  }, []);

  useEffect(() => {
    if (!soundEnabled) return;

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [role='button'], select");
      if (!interactive || interactive === lastHoverEl.current) return;

      const now = performance.now();
      if (now - lastHoverTime.current < 90) return;

      lastHoverEl.current = interactive;
      lastHoverTime.current = now;
      playHoverSound();
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("a, button, [role='button']");
      if (!interactive) return;
      playClickSound();
    };

    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });
    document.addEventListener("click", handleClick, { passive: true });

    return () => {
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("click", handleClick);
    };
  }, [soundEnabled]);

  return null;
}
