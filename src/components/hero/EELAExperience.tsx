"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HERO_RING_POSE,
  INITIAL_RING_ANIM,
  RingModel,
  type RingAnimState,
} from "@/components/hero/RingModel";
import {
  ElaraInfinityCuff3D,
  KashiJhumkaPair3D,
  NoorSapphireNecklace3D,
} from "@/components/hero/ProceduralJewelleryModels";
import { HERO_SHOWCASE_ASSETS } from "@/data/heroShowcase";
import { RingStudioEnvironment } from "@/components/hero/RingStudioEnvironment";
import { SoundToggle } from "@/components/audio/SoundToggle";
import { computeFitDistance, RING_BOUNDING_SIZE } from "@/lib/threeFraming";
import { playSoundEvent, type EelaSoundEvent } from "@/lib/sound";
import { useEelaStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

interface CameraAnimState {
  orbitAngle: number;
  elevation: number;
  zoomMultiplier: number;
  lookY: number;
}

const FINAL_CAMERA_STATE: CameraAnimState = {
  orbitAngle: 0,
  elevation: 0.08,
  zoomMultiplier: 1.0,
  lookY: 0,
};

function PersistentCameraRig({
  camRef,
  isInteractive,
}: {
  camRef: React.MutableRefObject<CameraAnimState>;
  isInteractive: boolean;
}) {
  const { camera, size } = useThree();
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    if (isInteractive) return; // OrbitControls owns camera in interactive hero mode
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = size.width / Math.max(size.height, 1);
    const padding = size.width < 640 ? 1.58 : size.width < 1024 ? 1.52 : 1.46;
    const baseDist = computeFitDistance(
      RING_BOUNDING_SIZE,
      persp.fov || 34,
      aspect,
      padding
    );

    const c = camRef.current;
    const dist = baseDist * c.zoomMultiplier;
    const x = Math.sin(c.orbitAngle) * dist;
    const z = Math.cos(c.orbitAngle) * dist;
    const y = c.elevation * dist * 0.25;

    camera.position.set(x, y, z);
    lookTarget.current.set(0, c.lookY, 0);
    camera.lookAt(lookTarget.current);
  });

  return null;
}

const INTRO_CAPTIONS = [
  {
    eyebrow: "EELA · The Making of Elegance",
    title: "Every beautiful piece begins with quiet intention.",
  },
  {
    eyebrow: "01 · The Gold",
    title: "Warm 18k gold takes its first sculptural form.",
  },
  {
    eyebrow: "02 · Forming the Ring",
    title: "Drawn into a seamless, comfort-fit loop.",
  },
  {
    eyebrow: "03 · The Solitaire Crown",
    title: "Four tapered prongs align with architectural precision.",
  },
  {
    eyebrow: "04 · The Diamond",
    title: "Seated to capture the quietest morning light.",
  },
  {
    eyebrow: "05 · Final Polish",
    title: "Crafted to be remembered.",
  },
];

export function EELAExperience() {
  const containerRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const heroTlRef = useRef<gsap.core.Timeline | null>(null);

  const ringAnimRef = useRef<RingAnimState>({ ...INITIAL_RING_ANIM });
  const camAnimRef = useRef<CameraAnimState>({
    orbitAngle: 0,
    elevation: 0.08,
    zoomMultiplier: 1.05,
    lookY: -0.2,
  });

  const [captionIdx, setCaptionIdx] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [jewelHovered, setJewelHovered] = useState(false);
  const [webglReady, setWebglReady] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const experiencePhase = useEelaStore((s) => s.experiencePhase);
  const setExperiencePhase = useEelaStore((s) => s.setExperiencePhase);
  const soundEnabled = useEelaStore((s) => s.soundEnabled);
  const soundRef = useRef(soundEnabled);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  const triggerSound = (evt: EelaSoundEvent) => {
    if (soundRef.current) playSoundEvent(evt);
  };

  // Initialize capabilities once
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    const raf = requestAnimationFrame(() => {
      setIsMobile(mobileMq.matches);
      try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
        if (!gl) {
          setWebglReady(false);
          setExperiencePhase("fallback");
          return;
        }
      } catch {
        setWebglReady(false);
        setExperiencePhase("fallback");
        return;
      }

      if (mq.matches || sessionStorage.getItem("eela-persistent-v1")) {
        Object.assign(ringAnimRef.current, {
          bandProgress: 1,
          moltenScale: 0,
          moltenOpacity: 0,
          galleryScale: 1,
          prongSpread: -0.02,
          prongY: 0,
          diamondY: 0.08,
          diamondScale: 1,
          paveScale: 1,
          ...HERO_RING_POSE,
        });
        Object.assign(camAnimRef.current, FINAL_CAMERA_STATE);
        setExperiencePhase("interactive");
      } else {
        setExperiencePhase("intro");
      }
    });

    const onResize = () => setIsMobile(mobileMq.matches);
    mobileMq.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(raf);
      mobileMq.removeEventListener("change", onResize);
    };
  }, [setExperiencePhase]);

  // TIMELINE A: IntroTimeline (controls only the ring-making story up to final hero pose)
  useEffect(() => {
    if (experiencePhase !== "intro" || !webglReady) return;

    const ctx = gsap.context(() => {
      const r = ringAnimRef.current;
      const c = camAnimRef.current;

      Object.assign(r, INITIAL_RING_ANIM);
      Object.assign(c, {
        orbitAngle: 0,
        elevation: 0.08,
        zoomMultiplier: 1.05,
        lookY: -0.2,
      });

      gsap.set(".intro-ui-el", { opacity: 1, y: 0 });
      gsap.set(".hero-wordmark", {
        opacity: 0,
        clipPath: "inset(0 15% 0 15%)",
      });
      gsap.set(
        ".hero-label, .hero-title, .hero-price, .hero-desc, .hero-cta-primary, .hero-cta-secondary, .hero-controls",
        { opacity: 0, y: 14 }
      );

      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("eela-persistent-v1", "1");
          setExperiencePhase("hero-reveal");
        },
      });
      introTlRef.current = tl;

      // SCENE 01 — THE FIRST IMPRESSION
      tl.addLabel("intro")
        .call(() => {
          setCaptionIdx(0);
          triggerSound("intro");
        })
        .fromTo(
          ".intro-caption-box",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }
        )
        .to({}, { duration: 0.85 });

      // SCENE 02 — THE GOLD
      tl.addLabel("gold-formation")
        .call(() => {
          setCaptionIdx(1);
          triggerSound("gold-formation");
        })
        .to(c, {
          zoomMultiplier: 0.86,
          orbitAngle: 0.16,
          lookY: -0.32,
          duration: 1.7,
          ease: "power2.inOut",
        })
        .to(
          r,
          {
            moltenScale: 1,
            moltenOpacity: 1,
            duration: 1.3,
            ease: "sine.inOut",
          },
          "<0.2"
        );

      // SCENE 03 — FORMING THE RING
      tl.addLabel("ring-forming")
        .call(() => {
          setCaptionIdx(2);
          triggerSound("ring-forming");
        })
        .to(r, {
          moltenScale: 0.3,
          moltenOpacity: 0,
          duration: 0.85,
          ease: "power2.in",
        })
        .to(
          r,
          {
            bandProgress: 1,
            rotY: 0.35,
            rotX: 0.28,
            duration: 2.4,
            ease: "power2.inOut",
          },
          "<0.1"
        )
        .to(
          c,
          {
            zoomMultiplier: 1.0,
            orbitAngle: -0.32,
            elevation: 0.18,
            lookY: 0,
            duration: 2.4,
            ease: "sine.inOut",
          },
          "<"
        );

      // SCENE 04 — THE SOLITAIRE CROWN
      tl.addLabel("crown-assembly")
        .call(() => {
          setCaptionIdx(3);
          triggerSound("crown-assembly");
        })
        .to(c, {
          zoomMultiplier: 0.74,
          orbitAngle: 0.22,
          elevation: 0.3,
          lookY: 0.68,
          duration: 1.35,
          ease: "power2.inOut",
        })
        .to(
          r,
          {
            galleryScale: 1,
            prongY: 0,
            prongSpread: 0.045,
            duration: 1.45,
            ease: "expo.out",
          },
          "<0.25"
        );

      // SCENE 05 — THE DIAMOND
      tl.addLabel("diamond-setting")
        .call(() => {
          setCaptionIdx(4);
          triggerSound("diamond-setting");
        })
        .to(r, {
          diamondScale: 1,
          duration: 0.5,
          ease: "power2.out",
        })
        .to(r, {
          diamondY: 0.08,
          duration: 1.1,
          ease: "circ.out",
        })
        .to(
          r,
          {
            prongSpread: -0.02,
            paveScale: 1,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.3"
        );

      // SCENE 06 — FINAL POLISH (Ring settles into its exact final hero composition & stays there!)
      tl.addLabel("final-polish")
        .call(() => {
          setCaptionIdx(5);
          triggerSound("final-polish");
        })
        .to(c, {
          ...FINAL_CAMERA_STATE,
          duration: 2.3,
          ease: "power3.inOut",
        })
        .to(
          r,
          {
            ...HERO_RING_POSE,
            duration: 2.3,
            ease: "power3.inOut",
          },
          "<"
        );
    }, containerRef);

    return () => {
      introTlRef.current?.kill();
    };
  }, [experiencePhase, webglReady, setExperiencePhase]);

  // TIMELINE B: HomepageRevealTimeline (Ring stays locked in place; only HTML interface transforms!)
  useEffect(() => {
    if (experiencePhase === "hero-reveal") {
      // Guarantee ring & camera stay locked in their exact final hero composition
      Object.assign(ringAnimRef.current, {
        bandProgress: 1,
        moltenScale: 0,
        moltenOpacity: 0,
        galleryScale: 1,
        prongSpread: -0.02,
        prongY: 0,
        diamondY: 0.08,
        diamondScale: 1,
        paveScale: 1,
        ...HERO_RING_POSE,
      });
      Object.assign(camAnimRef.current, FINAL_CAMERA_STATE);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            setExperiencePhase("interactive");
          },
        });
        heroTlRef.current = tl;

        // 1. interfaceTransition: Intro-only text & controls fade out; Wordmark reveals behind the persistent ring
        tl.addLabel("interfaceTransition")
          .call(() => {
            triggerSound("hero-reveal");
          })
          .to(".intro-ui-el", {
            opacity: 0,
            y: -10,
            duration: 0.55,
            stagger: 0.05,
            ease: "power2.out",
          })
          .to(
            ".hero-wordmark",
            {
              opacity: 1,
              clipPath: "inset(0 0% 0 0%)",
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.25"
          )
          // 2. heroContentReveal: Staggered editorial product info, CTAs, and controls
          .addLabel("heroContentReveal", "-=0.45")
          .to(
            ".hero-label",
            { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
            "heroContentReveal"
          )
          .to(
            ".hero-title",
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
            "heroContentReveal+=0.08"
          )
          .to(
            ".hero-price",
            { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
            "heroContentReveal+=0.14"
          )
          .to(
            ".hero-desc",
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
            "heroContentReveal+=0.2"
          )
          .to(
            ".hero-cta-primary",
            { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
            "heroContentReveal+=0.28"
          )
          .to(
            ".hero-cta-secondary",
            { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
            "heroContentReveal+=0.34"
          )
          .to(
            ".hero-controls",
            { opacity: 1, y: 0, duration: 0.45, ease: "sine.out" },
            "heroContentReveal+=0.4"
          );
      }, containerRef);

      return () => ctx.revert();
    }

    if (experiencePhase === "interactive" || experiencePhase === "fallback") {
      gsap.set(".intro-ui-el", { opacity: 0 });
      gsap.set(".hero-wordmark", {
        opacity: 1,
        clipPath: "inset(0 0% 0 0%)",
      });
      gsap.set(
        ".hero-label, .hero-title, .hero-price, .hero-desc, .hero-cta-primary, .hero-cta-secondary, .hero-controls",
        { opacity: 1, y: 0, clearProps: "transform" }
      );
    }
  }, [experiencePhase, setExperiencePhase]);

  const handleSkipIntro = () => {
    if (introTlRef.current) {
      introTlRef.current.kill();
    }
    sessionStorage.setItem("eela-persistent-v1", "1");

    // Lock the persistent ring into its exact final hero composition
    Object.assign(ringAnimRef.current, {
      bandProgress: 1,
      moltenScale: 0,
      moltenOpacity: 0,
      galleryScale: 1,
      prongSpread: -0.02,
      prongY: 0,
      diamondY: 0.08,
      diamondScale: 1,
      paveScale: 1,
      ...HERO_RING_POSE,
    });
    Object.assign(camAnimRef.current, FINAL_CAMERA_STATE);

    // Run the exact same HomepageRevealTimeline
    setExperiencePhase("hero-reveal");
  };

  const handleReplay = () => {
    if (heroTlRef.current) {
      heroTlRef.current.kill();
    }
    setActiveSlide(0);
    sessionStorage.removeItem("eela-persistent-v1");
    setExperiencePhase("intro");
  };

  const handleSlideChange = (nextIdx: number) => {
    const wrapped =
      (nextIdx + HERO_SHOWCASE_ASSETS.length) % HERO_SHOWCASE_ASSETS.length;
    setActiveSlide(wrapped);
    triggerSound("drawer-open");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!spotlightRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    gsap.to(spotlightRef.current, {
      background: `radial-gradient(620px circle at ${x}% ${y}%, rgba(214,193,160,0.38), rgba(240,237,229,0.22) 45%, rgba(248,246,241,0) 75%)`,
      duration: 0.55,
      ease: "power2.out",
    });
  };

  const isIntro = experiencePhase === "intro";
  const showIntroUi =
    experiencePhase === "intro" || experiencePhase === "hero-reveal";
  const isInteractive =
    experiencePhase === "interactive" || experiencePhase === "fallback";
  const caption = INTRO_CAPTIONS[captionIdx];
  const currentSlide = HERO_SHOWCASE_ASSETS[activeSlide];

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[100vh] w-full flex flex-col justify-between overflow-hidden bg-ivory text-soft-black"
    >
      {/* Layer 0: HomepageBackground (Constant Warm Ivory studio) */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F8F6F1 50%, #EFECE3 100%)",
        }}
      />
      <div
        ref={spotlightRef}
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(620px circle at 50% 45%, rgba(214,193,160,0.32), rgba(240,237,229,0.18) 45%, rgba(248,246,241,0) 75%)",
        }}
      />
      <div
        className={cn(
          "pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-0 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full blur-[90px] transition-all duration-700",
          jewelHovered ? "bg-champagne/45 scale-110" : "bg-champagne/30 scale-100"
        )}
      />

      {/* Top Spacer / Intro-Only Controls (Navbar reveals cleanly over this height) */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12 pt-6 h-16 lg:h-[72px] flex items-center justify-between pointer-events-none">
        {showIntroUi && (
          <>
            <span className="intro-ui-el text-[10px] tracking-[0.32em] uppercase text-gold">
              EELA · Atelier Film
            </span>
            <div className="intro-ui-el flex items-center gap-5 pointer-events-auto">
              <SoundToggle showLabel />
              <button
                type="button"
                onClick={handleSkipIntro}
                className="text-[10px] tracking-[0.24em] uppercase text-espresso/75 hover:text-soft-black border-b border-espresso/30 pb-0.5 transition-colors cursor-pointer"
              >
                Skip Intro
              </button>
            </div>
          </>
        )}
      </div>

      {/* Center Stage: HeroWordmark (z-10) + PersistentThreeScene (z-20) + Left Hallmark + Slider Arrows */}
      <div className="relative flex-1 w-full flex items-center justify-center min-h-[320px] sm:min-h-[400px] lg:min-h-[460px]">
        {/* Left-Side EELA Full Form Editorial Hallmark */}
        {!isIntro && (
          <div className="hero-label hidden lg:flex flex-col gap-1.5 absolute left-10 xl:left-12 top-1/2 -translate-y-1/2 z-30 pointer-events-none max-w-[190px]">
            <span className="text-[9px] tracking-[0.32em] uppercase text-gold">
              The House Meaning
            </span>
            <p className="font-serif italic text-lg leading-snug text-espresso/85">
              <span className="not-italic font-normal text-soft-black">E</span>
              xpress{" "}
              <span className="not-italic font-normal text-soft-black">E</span>
              normous{" "}
              <span className="not-italic font-normal text-soft-black">L</span>
              ove &amp;{" "}
              <span className="not-italic font-normal text-soft-black">A</span>
              ffection
            </p>
            <span className="h-px w-10 bg-champagne mt-1" />
          </div>
        )}

        {/* Layer 1: HeroWordmark behind the ring */}
        <h1
          aria-label="EELA"
          className="hero-wordmark relative z-10 pointer-events-none select-none font-serif text-[clamp(5rem,20vw,18rem)] leading-none tracking-[0.22em] font-light uppercase text-espresso/[0.08] drop-shadow-[0_2px_16px_rgba(48,37,31,0.04)] pl-[0.22em]"
        >
          EELA
        </h1>

        {/* Layer 2: PersistentThreeScene (100% Real 3D Models for all 4 categories + 360° OrbitControls) */}
        <div
          onMouseEnter={() => isInteractive && setJewelHovered(true)}
          onMouseLeave={() => setJewelHovered(false)}
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
        >
          {webglReady ? (
            <div
              className={cn(
                "w-full h-full pointer-events-auto",
                isInteractive && "cursor-grab active:cursor-grabbing"
              )}
            >
              <Canvas
                shadows={!isMobile}
                dpr={isMobile ? [1, 1.5] : [1, 2]}
                camera={{ position: [0, 0.14, 5.4], fov: 34 }}
                gl={{
                  antialias: true,
                  alpha: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.15,
                }}
              >
                <PersistentCameraRig
                  camRef={camAnimRef}
                  isInteractive={isInteractive}
                />
                {isInteractive && (
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    enableDamping
                    dampingFactor={0.06}
                    rotateSpeed={0.65}
                  />
                )}
                <RingStudioEnvironment isMobile={isMobile} />
                {activeSlide === 0 && (
                  <RingModel
                    animRef={ringAnimRef}
                    isInteractive={isInteractive}
                    hovered={jewelHovered}
                  />
                )}
                {activeSlide === 1 && (
                  <KashiJhumkaPair3D hovered={jewelHovered} />
                )}
                {activeSlide === 2 && (
                  <NoorSapphireNecklace3D hovered={jewelHovered} />
                )}
                {activeSlide === 3 && (
                  <ElaraInfinityCuff3D hovered={jewelHovered} />
                )}
                <ContactShadows
                  position={[0, -1.5, 0]}
                  opacity={0.16}
                  scale={5}
                  blur={2.6}
                  far={4}
                  color="#5c4e43"
                />
              </Canvas>
            </div>
          ) : (
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border border-champagne/40 shadow-xl bg-cream pointer-events-auto">
              <Image
                src={currentSlide.posterImage}
                alt={currentSlide.name}
                fill
                priority
                sizes="300px"
                className="object-cover"
              />
            </div>
          )}
        </div>

        {/* Smooth Slider Prev/Next Arrows & Category Selector */}
        {!isIntro && (
          <>
            <button
              type="button"
              onClick={() => handleSlideChange(activeSlide - 1)}
              aria-label="Previous accessory"
              className="hero-controls absolute left-4 sm:left-8 lg:right-24 lg:left-auto lg:top-[44%] top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-border/80 bg-ivory/80 backdrop-blur-sm flex items-center justify-center text-espresso hover:border-espresso hover:bg-ivory transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => handleSlideChange(activeSlide + 1)}
              aria-label="Next accessory"
              className="hero-controls absolute right-4 sm:right-8 lg:right-12 lg:top-[44%] top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-border/80 bg-ivory/80 backdrop-blur-sm flex items-center justify-center text-espresso hover:border-espresso hover:bg-ivory transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Stage: IntroOverlay Caption (absolute, zero layout shift) + Homepage Hero Product Info & CTAs */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-12 pb-8 sm:pb-10 pt-2">
        {/* Intro-Only Bottom Storytelling Caption — positioned absolutely so unmounting it never shifts the Canvas height */}
        {showIntroUi && (
          <div className="intro-ui-el intro-caption-box pointer-events-none absolute inset-x-6 -top-16 sm:-top-20 text-center space-y-1.5">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
              {caption.eyebrow}
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-soft-black font-light">
              {caption.title}
            </p>
          </div>
        )}

        {/* Minimal Accessory Slide Pills centered above bottom hairline */}
        {!isIntro && (
          <div className="hero-controls flex items-center justify-center gap-2 sm:gap-5 pb-4">
            {HERO_SHOWCASE_ASSETS.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSlideChange(idx)}
                className={cn(
                  "text-[10px] tracking-[0.22em] uppercase transition-all cursor-pointer pb-1 border-b",
                  activeSlide === idx
                    ? "text-soft-black border-espresso font-medium"
                    : "text-muted-foreground border-transparent hover:text-espresso"
                )}
              >
                0{idx + 1} {slide.label}
              </button>
            ))}
          </div>
        )}

        {/* Homepage Hero Product Information, Actions & Controls */}
        <div
          className={cn(
            "border-t border-border/80 pt-5 sm:pt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6",
            isIntro ? "pointer-events-none" : "pointer-events-auto"
          )}
        >
          {/* ProductInformation */}
          <div className="space-y-2 max-w-xl">
            <p className="hero-label lg:hidden text-[11px] font-serif italic text-espresso/80">
              EELA — Express Enormous Love &amp; Affection
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5"
              >
                <p className="hero-label text-[10px] tracking-[0.26em] uppercase text-gold">
                  {currentSlide.eyebrow}
                </p>
                <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  <h2 className="hero-title font-serif text-2xl sm:text-3xl text-soft-black font-light">
                    {currentSlide.name}
                  </h2>
                  <span className="hero-price text-sm sm:text-base text-espresso font-medium">
                    {currentSlide.price}
                  </span>
                </div>
                <p className="hero-desc text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {currentSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* HeroActions & HeroControls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-4 sm:gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={currentSlide.href}
                className="hero-cta-primary group inline-flex items-center gap-2.5 px-7 py-3 bg-espresso text-ivory text-[11px] tracking-[0.22em] uppercase hover:bg-soft-black transition-all duration-300 shadow-sm"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/shop"
                className="hero-cta-secondary inline-flex items-center px-6 py-3 border border-espresso/30 text-espresso text-[11px] tracking-[0.2em] uppercase hover:border-espresso hover:bg-cream transition-colors duration-300"
              >
                All Pieces
              </Link>
            </div>

            <div className="hero-controls flex items-center gap-4 sm:pl-3 sm:border-l sm:border-border">
              {webglReady && (
                <button
                  type="button"
                  onClick={handleReplay}
                  title="Replay Craft Film"
                  className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-soft-black transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Film</span>
                </button>
              )}
              <SoundToggle showLabel />
              <a
                href="#shop-featured"
                className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase text-muted-foreground hover:text-soft-black transition-colors"
              >
                <span>Scroll</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
