import type Lenis from "lenis";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

let scrollTriggerRegistered = false;
let activeLenis: Lenis | null = null;
let cachedScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger | null =
  null;

export async function loadGsap() {
  const gsapModule = await import("gsap");
  const gsap = gsapModule.gsap ?? gsapModule.default;
  const { ScrollTrigger } = await import("gsap/ScrollTrigger");

  if (!scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
  cachedScrollTrigger = ScrollTrigger;

  return { gsap, ScrollTrigger };
}

export async function loadLenis() {
  const lenisModule = await import("lenis");
  return lenisModule.default;
}

export function registerLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function pauseSmoothScroll() {
  activeLenis?.stop();
}

export function resumeSmoothScroll() {
  activeLenis?.start();
}

/**
 * Unified programmatic scroll helper routing through active Lenis when available,
 * with native instant/smooth fallback for reduced-motion or uninitialized views.
 */
export function scrollToTarget(target: string | number | HTMLElement) {
  if (typeof window === "undefined") return;
  const reduced = prefersReducedMotion();

  if (activeLenis && !reduced) {
    activeLenis.scrollTo(target, {
      offset: 0,
      duration: 1.05,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({
      top: target,
      behavior: reduced ? "auto" : "smooth",
    });
    return;
  }

  const el =
    typeof target === "string"
      ? document.getElementById(target.replace(/^#/, ""))
      : target;

  el?.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  });
}

/** Refreshes active ScrollTrigger geometry cleanly after accordion/layout shifts. */
export function refreshScrollTriggers() {
  if (cachedScrollTrigger) {
    cachedScrollTrigger.refresh();
    return;
  }
  if (typeof window !== "undefined") {
    loadGsap().then(({ ScrollTrigger }) => {
      ScrollTrigger.refresh();
    });
  }
}
