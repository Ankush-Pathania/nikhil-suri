/**
 * Design system token references and TypeScript constants.
 *
 * Visual values (colors, typography clamps, spacing, borders, shadows) live in
 * `app/globals.css` as CSS custom properties and Tailwind `@theme inline` tokens
 * so there is a single styling source of truth.
 */

export const CSS_VAR = {
  color: {
    bg: "var(--color-bg)",
    bgDeep: "var(--color-bg-deep)",
    surface: "var(--color-surface)",
    surfaceElevated: "var(--color-surface-elevated)",
    accent: "var(--color-accent)",
    accentHover: "var(--color-accent-hover)",
    accentDeep: "var(--color-accent-deep)",
    textPrimary: "var(--color-text-primary)",
    textSecondary: "var(--color-text-secondary)",
    textMuted: "var(--color-text-muted)",
    textInverse: "var(--color-text-inverse)",
    border: "var(--color-border)",
    borderStrong: "var(--color-border-strong)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    error: "var(--color-error)",
    info: "var(--color-info)",
  },
  font: {
    display: "var(--font-display)",
    sans: "var(--font-sans)",
    mono: "var(--font-mono)",
  },
  shadow: {
    smBlack: "var(--shadow-sm-black)",
    mdBlack: "var(--shadow-md-black)",
    lgBlack: "var(--shadow-lg-black)",
    smWhite: "var(--shadow-sm-white)",
    mdWhite: "var(--shadow-md-white)",
    lgWhite: "var(--shadow-lg-white)",
    smRed: "var(--shadow-sm-red)",
    mdRed: "var(--shadow-md-red)",
    lgRed: "var(--shadow-lg-red)",
  },
  zIndex: {
    base: "var(--z-base)",
    elevated: "var(--z-elevated)",
    sticky: "var(--z-sticky)",
    header: "var(--z-header)",
    overlay: "var(--z-overlay)",
    modal: "var(--z-modal)",
    toast: "var(--z-toast)",
  },
} as const;

export const MOTION_TOKENS = {
  durationMs: {
    fast: 150,
    normal: 300,
    slow: 600,
    cinematic: 1000,
  },
  durationSec: {
    fast: 0.15,
    normal: 0.3,
    slow: 0.6,
    cinematic: 1.0,
  },
  ease: {
    standard: "cubic-bezier(0.22, 1, 0.36, 1)",
    entrance: "cubic-bezier(0.16, 1, 0.3, 1)",
    exit: "cubic-bezier(0.7, 0, 0.84, 0)",
    gsapStandard: "power3.out",
    gsapEntrance: "expo.out",
    gsapExit: "power3.in",
  },
  staggerSec: {
    tight: 0.04,
    base: 0.06,
    relaxed: 0.1,
  },
} as const;

export const SPACING_SCALE = [
  { token: "--space-1", px: 4, label: "1 / 4px" },
  { token: "--space-2", px: 8, label: "2 / 8px" },
  { token: "--space-3", px: 12, label: "3 / 12px" },
  { token: "--space-4", px: 16, label: "4 / 16px" },
  { token: "--space-6", px: 24, label: "6 / 24px" },
  { token: "--space-8", px: 32, label: "8 / 32px" },
  { token: "--space-10", px: 40, label: "10 / 40px" },
  { token: "--space-12", px: 48, label: "12 / 48px" },
  { token: "--space-16", px: 64, label: "16 / 64px" },
  { token: "--space-20", px: 80, label: "20 / 80px" },
  { token: "--space-24", px: 96, label: "24 / 96px" },
  { token: "--space-30", px: 120, label: "30 / 120px" },
  { token: "--space-40", px: 160, label: "40 / 160px" },
] as const;

export const COLOR_PALETTE_TOKENS = [
  { group: "Surfaces & Canvas", name: "Background", varName: "--color-bg", role: "Primary canvas" },
  { group: "Surfaces & Canvas", name: "Deep Black", varName: "--color-bg-deep", role: "Hard shadows & deep contrast" },
  { group: "Surfaces & Canvas", name: "Primary Surface", varName: "--color-surface", role: "Cards & structural blocks" },
  { group: "Surfaces & Canvas", name: "Elevated Surface", varName: "--color-surface-elevated", role: "Hover & interactive layers" },
  { group: "Brand Accents", name: "Primary Red", varName: "--color-accent", role: "Strategic CTAs & highlights" },
  { group: "Brand Accents", name: "Red Hover", varName: "--color-accent-hover", role: "Active hover feedback" },
  { group: "Brand Accents", name: "Deep Crimson", varName: "--color-accent-deep", role: "Pressed & secondary red accents" },
  { group: "Typography & Borders", name: "Primary Text", varName: "--color-text-primary", role: "Headings & body copy" },
  { group: "Typography & Borders", name: "Secondary Text", varName: "--color-text-secondary", role: "Supporting descriptions" },
  { group: "Typography & Borders", name: "Muted Text", varName: "--color-text-muted", role: "Indices & subtle metadata" },
  { group: "Typography & Borders", name: "Border", varName: "--color-border", role: "Structural hairlines" },
  { group: "Typography & Borders", name: "Strong Border", varName: "--color-border-strong", role: "High-contrast brutalist frames" },
  { group: "Functional Status", name: "Success", varName: "--color-success", role: "Positive state" },
  { group: "Functional Status", name: "Warning", varName: "--color-warning", role: "Caution state" },
  { group: "Functional Status", name: "Error", varName: "--color-error", role: "Validation & error state" },
  { group: "Functional Status", name: "Information", varName: "--color-info", role: "Neutral system info" },
] as const;

export type ShadowSize = "none" | "sm" | "md" | "lg";
export type ShadowTone = "black" | "white" | "red";
