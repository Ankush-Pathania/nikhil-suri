/**
 * Centralized "Controlled Chaos" motion design tokens.
 * Standardizes durations, staggers, easings, responsive travel distances,
 * Lenis inertia, and ScrollTrigger activation points.
 */

export const MOTION_CONFIG = {
  duration: {
    micro: 0.3,
    standard: 0.88,
    cinematic: 1.28,
  },
  stagger: {
    tight: 0.08,
    standard: 0.1,
    relaxed: 0.12,
  },
  ease: {
    primary: "power4.out",
    secondary: "power3.out",
    transition: "power2.inOut",
  },
  distance: {
    desktop: { sm: 60, md: 85, lg: 120 },
    tablet: { sm: 38, md: 54, lg: 72 },
    mobile: { sm: 20, md: 28, lg: 38 },
  },
  parallax: {
    /** Approximate 5-15% of element dimension / viewport travel bands. */
    subtle: 0.06,
    medium: 0.1,
    strong: 0.14,
  },
  scrollTrigger: {
    start: "top 85%",
    earlyStart: "top 90%",
    deepStart: "top 78%",
  },
  lenis: {
    lerp: 0.088,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
  },
  breakpoints: {
    desktop: "(min-width: 1024px)",
    tablet: "(min-width: 768px) and (max-width: 1023px)",
    mobile: "(max-width: 767px)",
    reduce: "(prefers-reduced-motion: reduce)",
  },
} as const;

export type DeviceTier = "desktop" | "tablet" | "mobile";
export type DistanceScale = "sm" | "md" | "lg";

export function getDistanceForTier(
  tier: DeviceTier,
  scale: DistanceScale = "md"
): number {
  return MOTION_CONFIG.distance[tier][scale];
}
