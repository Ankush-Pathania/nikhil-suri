export {
  MOTION_CONFIG,
  getDistanceForTier,
  type DeviceTier,
  type DistanceScale,
} from "./config";

export {
  prefersReducedMotion,
  isCoarsePointer,
  loadGsap,
  loadLenis,
  registerLenisInstance,
  getLenisInstance,
  pauseSmoothScroll,
  resumeSmoothScroll,
  scrollToTarget,
  refreshScrollTriggers,
} from "./gsap";

export {
  revealFromLeft,
  revealFromRight,
  revealFromTop,
  revealFromBottom,
  revealDiagonal,
  maskedTextReveal,
  directionalImageReveal,
  expandDivider,
  drawSvgStrokes,
  scrollParallax,
} from "./animations";
