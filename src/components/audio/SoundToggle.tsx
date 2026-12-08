"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEelaStore } from "@/store/useStore";
import { useHydrated } from "@/hooks/useHydrated";
import { playClickSound, unlockAudio } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface SoundToggleProps {
  light?: boolean;
  showLabel?: boolean;
  className?: string;
}

export function SoundToggle({
  light = false,
  showLabel = false,
  className,
}: SoundToggleProps) {
  const mounted = useHydrated();
  const soundEnabled = useEelaStore((s) => s.soundEnabled);
  const toggleSound = useEelaStore((s) => s.toggleSound);

  const active = mounted ? soundEnabled : false;

  return (
    <button
      type="button"
      onClick={() => {
        if (!active) {
          unlockAudio();
          setTimeout(() => playClickSound(), 20);
        }
        toggleSound();
      }}
      aria-label={active ? "Mute sound effects" : "Enable sound effects"}
      title={active ? "SOUND ON" : "SOUND OFF"}
      className={cn(
        "inline-flex items-center gap-2 transition-colors cursor-pointer",
        light
          ? "text-ivory/85 hover:text-champagne"
          : "text-soft-black/80 hover:text-gold",
        className
      )}
    >
      {active ? (
        <Volume2 className="w-4 h-4 stroke-[1.5]" />
      ) : (
        <VolumeX className="w-4 h-4 stroke-[1.5]" />
      )}
      {showLabel && (
        <span className="text-[10px] tracking-[0.22em] uppercase whitespace-nowrap">
          {active ? "SOUND ON" : "SOUND OFF"}
        </span>
      )}
    </button>
  );
}
