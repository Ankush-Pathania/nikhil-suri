export type BrandCategoryId = "markets" | "mindset" | "content" | "community";

export interface BrandCategory {
  id: BrandCategoryId;
  index: string;
  label: string;
  headline: string;
  description: string;
  /** Allows per-category right photograph swap once final photoshoot assets arrive. */
  imageSrc: string;
  imageAlt: string;
  /** Subtle editorial framing/contrast shift for visual feedback across tabs when sharing placeholder. */
  imageFilterClass: string;
  imagePositionClass: string;
}

export interface SocialLinkConfig {
  id: "instagram" | "telegram" | "youtube";
  label: string;
  /** Leave null until verified social profile URLs are provided by the client. */
  href: string | null;
}

export const GANGSTA_ASSETS = {
  leftPortrait: "/images/gangsta-left.webp",
  rightPortrait: "/images/gangsta-right.webp",
  brandGraphic: "/images/gangsta-brand-graphic.svg",
} as const;

export const GANGSTA_CATEGORIES: readonly BrandCategory[] = [
  {
    id: "markets",
    index: "01",
    label: "MARKETS",
    headline: "INDEPENDENT MARKET EXECUTION",
    description:
      "Exploring forex, cryptocurrency, day trading, and scalping through an independent approach to financial markets.",
    imageSrc: GANGSTA_ASSETS.rightPortrait,
    imageAlt: "Nikhil Suri monochrome streetwear editorial portrait — Markets focus",
    imageFilterClass: "grayscale contrast-[1.15] brightness-[0.95]",
    imagePositionClass: "object-[50%_20%]",
  },
  {
    id: "mindset",
    index: "02",
    label: "MINDSET",
    headline: "PROCESS OVER OUTCOME",
    description:
      "Discipline, patience, and continuous learning. The process matters as much as the outcome.",
    imageSrc: GANGSTA_ASSETS.rightPortrait,
    imageAlt: "Nikhil Suri monochrome streetwear editorial portrait — Mindset focus",
    imageFilterClass: "grayscale contrast-[1.28] brightness-[0.88]",
    imagePositionClass: "object-[50%_14%] scale-[1.03]",
  },
  {
    id: "content",
    index: "03",
    label: "CONTENT",
    headline: "RAW CONVERSATIONS & MEDIA",
    description:
      "Building a platform for financial market perspectives, trading experiences, and authentic conversations.",
    imageSrc: GANGSTA_ASSETS.rightPortrait,
    imageAlt: "Nikhil Suri monochrome streetwear editorial portrait — Content focus",
    imageFilterClass: "grayscale contrast-[1.18] brightness-[0.98]",
    imagePositionClass: "object-[48%_24%] scale-[1.01]",
  },
  {
    id: "community",
    index: "04",
    label: "COMMUNITY",
    headline: "COLLECTIVE GROWTH",
    description:
      "Connecting with people who share an interest in financial markets, personal growth, and entrepreneurship.",
    imageSrc: GANGSTA_ASSETS.rightPortrait,
    imageAlt: "Nikhil Suri monochrome streetwear editorial portrait — Community focus",
    imageFilterClass: "grayscale contrast-[1.22] brightness-[0.92]",
    imagePositionClass: "object-[52%_18%] scale-[1.02]",
  },
] as const;

export const GANGSTA_SOCIAL_LINKS: readonly SocialLinkConfig[] = [
  { id: "instagram", label: "Instagram", href: null },
  { id: "telegram", label: "Telegram", href: null },
  { id: "youtube", label: "YouTube", href: null },
] as const;

export const GANGSTA_INTRO = {
  heading: "GANGSTA TRADING IS MORE THAN A NAME.",
  body: "It's an independent brand built around financial markets, discipline, culture, and the ambition to create something beyond the charts.",
} as const;
