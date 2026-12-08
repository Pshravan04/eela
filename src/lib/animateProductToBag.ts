"use client";

import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import type { ProductCategory } from "@/types";

gsap.registerPlugin(MotionPathPlugin);

export interface AnimateProductToBagOptions {
  sourceElement: HTMLElement | null;
  targetElement: HTMLElement | null;
  productImage: string;
  productName: string;
  category?: ProductCategory;
  onComplete?: () => void;
  onError?: (err: unknown) => void;
}

const activeClones = new Set<HTMLElement>();

function ensureOverlayLayer(): HTMLElement {
  let layer = document.getElementById("eela-fly-layer");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "eela-fly-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.style.position = "fixed";
    layer.style.inset = "0";
    layer.style.pointerEvents = "none";
    layer.style.zIndex = "90";
    layer.style.overflow = "hidden";
    document.body.appendChild(layer);
  }
  return layer;
}

function getCategoryFlightRotation(category?: ProductCategory): number {
  switch (category) {
    case "Rings":
      return 12;
    case "Earrings":
      return -6;
    case "Necklaces":
      return 3;
    case "Bracelets":
      return 9;
    default:
      return 5;
  }
}

/**
 * Animates a product visual lifting from its card, flying along a curved
 * GSAP MotionPath into the navbar bag icon, and triggering bag feedback.
 */
export function animateProductToBag({
  sourceElement,
  targetElement,
  productImage,
  productName,
  category,
  onComplete,
  onError,
}: AnimateProductToBagOptions): () => void {
  if (typeof window === "undefined") return () => {};

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!sourceElement || !targetElement || prefersReduced) {
    if (targetElement && !prefersReduced) {
      gsap.fromTo(
        targetElement,
        { scale: 1 },
        { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }
      );
    }
    onComplete?.();
    return () => {};
  }

  let tl: gsap.core.Timeline | null = null;
  let clone: HTMLDivElement | null = null;

  const cleanup = () => {
    if (tl) {
      tl.kill();
      tl = null;
    }
    if (clone) {
      activeClones.delete(clone);
      clone.remove();
      clone = null;
    }
    if (sourceElement) {
      gsap.set(sourceElement, { clearProps: "opacity" });
    }
  };

  try {
    const srcRect = sourceElement.getBoundingClientRect();
    const dstRect = targetElement.getBoundingClientRect();

    if (srcRect.width === 0 || dstRect.width === 0) {
      onComplete?.();
      return () => {};
    }

    const layer = ensureOverlayLayer();

    clone = document.createElement("div");
    clone.style.position = "fixed";
    clone.style.left = `${srcRect.left}px`;
    clone.style.top = `${srcRect.top}px`;
    clone.style.width = `${srcRect.width}px`;
    clone.style.height = `${srcRect.height}px`;
    clone.style.border = "1px solid rgba(214, 193, 160, 0.85)";
    clone.style.backgroundColor = "#F0EDE5";
    clone.style.boxShadow = "0 18px 40px -12px rgba(48, 37, 31, 0.25)";
    clone.style.overflow = "hidden";
    clone.style.transformOrigin = "center center";
    clone.style.willChange = "transform, opacity";

    const img = document.createElement("img");
    img.src = productImage;
    img.alt = productName;
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.style.display = "block";
    clone.appendChild(img);

    // Subtle sheen highlight overlay
    const highlight = document.createElement("div");
    highlight.style.position = "absolute";
    highlight.style.inset = "0";
    highlight.style.background =
      "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 55%)";
    highlight.style.opacity = "0";
    clone.appendChild(highlight);

    layer.appendChild(clone);
    activeClones.add(clone);

    // Calculate relative delta from source center to target bag center
    const srcCenterX = srcRect.left + srcRect.width / 2;
    const srcCenterY = srcRect.top + srcRect.height / 2;
    const dstCenterX = dstRect.left + dstRect.width / 2;
    const dstCenterY = dstRect.top + dstRect.height / 2;

    const dx = dstCenterX - srcCenterX;
    const dy = dstCenterY - srcCenterY;

    const isMobile = window.innerWidth < 768;
    const arcLift = isMobile ? -44 : -82;
    const midX = dx * 0.45 + (dx >= 0 ? -24 : 24);
    const midY = Math.min(0, dy * 0.45) + arcLift;

    const flightRot = getCategoryFlightRotation(category);

    tl = gsap.timeline({
      onComplete: () => {
        // Step 04: Bag subtle bounce + ripple
        gsap.fromTo(
          targetElement,
          { scale: 1 },
          {
            scale: 1.16,
            duration: 0.18,
            yoyo: true,
            repeat: 1,
            ease: "back.out(1.5)",
          }
        );

        const ripple = document.getElementById("eela-bag-ripple");
        if (ripple) {
          gsap.fromTo(
            ripple,
            { scale: 0.7, opacity: 0.85 },
            { scale: 2.1, opacity: 0, duration: 0.55, ease: "power2.out" }
          );
        }

        cleanup();
        onComplete?.();
      },
    });

    // Step 02: Lift off card (0.38s)
    tl.to(sourceElement, {
      opacity: 0.68,
      duration: 0.25,
      ease: "power2.out",
    })
      .to(
        clone,
        {
          y: -12,
          scale: 1.06,
          boxShadow: "0 28px 54px -12px rgba(48, 37, 31, 0.34)",
          duration: 0.36,
          ease: "power2.out",
        },
        "<"
      )
      .to(
        highlight,
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        "<"
      )
      // Restore source card appearance smoothly
      .to(sourceElement, {
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      })
      // Step 03: Curved MotionPath flight to bag (0.9s)
      .to(
        clone,
        {
          motionPath: {
            path: [
              { x: 0, y: -12 },
              { x: midX, y: midY },
              { x: dx, y: dy },
            ],
            curviness: 1.35,
          },
          scale: 0.18,
          rotation: flightRot,
          borderRadius: "999px",
          boxShadow: "0 8px 16px -4px rgba(48, 37, 31, 0.15)",
          duration: 0.88,
          ease: "power2.inOut",
        },
        "-=0.45"
      )
      // Step 04: Disappear cleanly into bag center
      .to(
        clone,
        {
          scale: 0.06,
          opacity: 0,
          duration: 0.18,
          ease: "power2.in",
        },
        "-=0.14"
      );

    return cleanup;
  } catch (err) {
    cleanup();
    onError?.(err);
    return () => {};
  }
}
