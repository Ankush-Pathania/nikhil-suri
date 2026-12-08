import type gsap from "gsap";
import { MOTION_CONFIG } from "./config";

export type MotionTarget = gsap.TweenTarget;

interface DirectionalOptions {
  distance?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  stagger?: number;
  clearProps?: string;
}

export function revealFromLeft(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  position: gsap.Position = 0,
  opts: DirectionalOptions = {}
) {
  return tl.fromTo(
    target,
    { x: -(opts.distance ?? MOTION_CONFIG.distance.desktop.md), opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: opts.clearProps ?? "transform,opacity",
    },
    position
  );
}

export function revealFromRight(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  position: gsap.Position = 0,
  opts: DirectionalOptions = {}
) {
  return tl.fromTo(
    target,
    { x: opts.distance ?? MOTION_CONFIG.distance.desktop.md, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: opts.clearProps ?? "transform,opacity",
    },
    position
  );
}

export function revealFromTop(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  position: gsap.Position = 0,
  opts: DirectionalOptions = {}
) {
  return tl.fromTo(
    target,
    { y: -(opts.distance ?? MOTION_CONFIG.distance.desktop.sm), opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: opts.clearProps ?? "transform,opacity",
    },
    position
  );
}

export function revealFromBottom(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  position: gsap.Position = 0,
  opts: DirectionalOptions = {}
) {
  return tl.fromTo(
    target,
    { y: opts.distance ?? MOTION_CONFIG.distance.desktop.sm, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: opts.clearProps ?? "transform,opacity",
    },
    position
  );
}

export function revealDiagonal(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  position: gsap.Position = 0,
  opts: DirectionalOptions & { x?: number; y?: number; rotation?: number } = {}
) {
  return tl.fromTo(
    target,
    {
      x: opts.x ?? -MOTION_CONFIG.distance.desktop.sm,
      y: opts.y ?? MOTION_CONFIG.distance.desktop.sm,
      rotation: opts.rotation ?? 0,
      opacity: 0,
    },
    {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: opts.clearProps ?? "transform,opacity",
    },
    position
  );
}

export function maskedTextReveal(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  direction: "left" | "right" | "bottom" | "top" = "bottom",
  position: gsap.Position = 0,
  opts: { duration?: number; stagger?: number; ease?: string } = {}
) {
  const fromVars =
    direction === "left"
      ? { xPercent: -102, opacity: 0.2 }
      : direction === "right"
        ? { xPercent: 102, opacity: 0.2 }
        : direction === "top"
          ? { yPercent: -105, opacity: 0.2 }
          : { yPercent: 105, opacity: 0.2 };

  return tl.fromTo(
    target,
    fromVars,
    {
      xPercent: 0,
      yPercent: 0,
      opacity: 1,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? MOTION_CONFIG.stagger.tight,
      ease: opts.ease ?? MOTION_CONFIG.ease.primary,
      clearProps: "transform,opacity",
    },
    position
  );
}

export function directionalImageReveal(
  tl: gsap.core.Timeline,
  maskTarget: MotionTarget,
  imageTarget: MotionTarget | null,
  from: "left" | "right" | "bottom" | "top",
  position: gsap.Position = 0,
  opts: { duration?: number; scaleFrom?: number } = {}
) {
  const fromClip =
    from === "left"
      ? "inset(0% 100% 0% 0%)"
      : from === "right"
        ? "inset(0% 0% 0% 100%)"
        : from === "top"
          ? "inset(0% 0% 100% 0%)"
          : "inset(100% 0% 0% 0%)";

  tl.fromTo(
    maskTarget,
    { clipPath: fromClip },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: opts.duration ?? MOTION_CONFIG.duration.cinematic,
      ease: MOTION_CONFIG.ease.primary,
      clearProps: "clipPath",
    },
    position
  );

  if (imageTarget) {
    tl.fromTo(
      imageTarget,
      { scale: opts.scaleFrom ?? 1.08 },
      {
        scale: 1,
        duration: (opts.duration ?? MOTION_CONFIG.duration.cinematic) + 0.15,
        ease: MOTION_CONFIG.ease.secondary,
        clearProps: "transform",
      },
      position
    );
  }
}

export function expandDivider(
  tl: gsap.core.Timeline,
  target: MotionTarget,
  axis: "x" | "y" = "x",
  position: gsap.Position = 0,
  opts: { duration?: number; stagger?: number; origin?: string } = {}
) {
  const scaleProp = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const scaleTo = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };

  return tl.fromTo(
    target,
    {
      ...scaleProp,
      transformOrigin: opts.origin ?? (axis === "x" ? "left center" : "top center"),
    },
    {
      ...scaleTo,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0,
      ease: MOTION_CONFIG.ease.primary,
      clearProps: "transform",
    },
    position
  );
}

export function drawSvgStrokes(
  gsapInstance: typeof gsap,
  tl: gsap.core.Timeline,
  paths: Iterable<SVGGeometryElement>,
  position: gsap.Position = 0,
  opts: { duration?: number; stagger?: number; clear?: boolean } = {}
) {
  const pathList = Array.from(paths);
  if (pathList.length === 0) return;

  for (const p of pathList) {
    const len = p.getTotalLength();
    gsapInstance.set(p, { strokeDasharray: len, strokeDashoffset: len });
  }

  tl.to(
    pathList,
    {
      strokeDashoffset: 0,
      duration: opts.duration ?? MOTION_CONFIG.duration.standard,
      stagger: opts.stagger ?? 0.07,
      ease: MOTION_CONFIG.ease.secondary,
      clearProps: opts.clear === false ? undefined : "strokeDasharray,strokeDashoffset",
    },
    position
  );
}

export function scrollParallax(
  gsapInstance: typeof gsap,
  target: MotionTarget,
  trigger: gsap.DOMTarget,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars,
  opts: { start?: string; end?: string; scrub?: number | boolean } = {}
) {
  return gsapInstance.fromTo(target, fromVars, {
    ...toVars,
    ease: "none",
    scrollTrigger: {
      trigger,
      start: opts.start ?? "top bottom",
      end: opts.end ?? "bottom top",
      scrub: opts.scrub ?? true,
      invalidateOnRefresh: true,
    },
  });
}
