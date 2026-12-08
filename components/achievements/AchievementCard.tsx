"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, FileClock } from "lucide-react";
import type { AchievementItem, VerificationStatus } from "@/lib/achievements";
import { isCoarsePointer, loadGsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface AchievementCardProps {
  item: AchievementItem;
  hasLocalAsset: boolean;
  isDraggingTrack?: boolean;
  onOpenPreview?: (item: AchievementItem) => void;
}

const STATUS_BADGE_CLASSES: Record<VerificationStatus, string> = {
  Verified: "border-success/60 text-success",
  "Pending Verification": "border-border text-text-secondary",
  Unverified: "border-border text-text-secondary",
  "Evaluation Breached": "border-accent/70 text-accent",
};

/**
 * High-craft Neo-Brutalist achievement gallery item with separated transform layers:
 * - Outer slide wrapper (handled by AchievementMotion)
 * - Desktop-only restrained 3D tilt wrapper (<= 2.5deg, disabled while dragging)
 * - Image mask + pointer-reactive parallax layer (scale 1 -> 1.06 on hover)
 * - Hover red border & corner highlight + arrow & title response
 */
export function AchievementCard({
  item,
  hasLocalAsset,
  isDraggingTrack = false,
  onOpenPreview,
}: AchievementCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const imgParallaxRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(isDraggingTrack);

  useEffect(() => {
    draggingRef.current = isDraggingTrack;
  }, [isDraggingTrack]);

  useEffect(() => {
    const tiltEl = tiltRef.current;
    const parallaxEl = imgParallaxRef.current;
    if (!tiltEl || prefersReducedMotion() || isCoarsePointer()) return;

    let cancelled = false;
    let cleanupFn: (() => void) | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled || !tiltRef.current) return;

      gsap.set(tiltEl, { transformPerspective: 900, transformStyle: "preserve-3d" });

      const rotX = gsap.quickTo(tiltEl, "rotationX", {
        duration: 0.35,
        ease: "power3.out",
      });
      const rotY = gsap.quickTo(tiltEl, "rotationY", {
        duration: 0.35,
        ease: "power3.out",
      });
      const imgX = parallaxEl
        ? gsap.quickTo(parallaxEl, "x", { duration: 0.4, ease: "power3.out" })
        : null;
      const imgY = parallaxEl
        ? gsap.quickTo(parallaxEl, "y", { duration: 0.4, ease: "power3.out" })
        : null;

      const resetAll = () => {
        rotX(0);
        rotY(0);
        imgX?.(0);
        imgY?.(0);
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch" || draggingRef.current) {
          resetAll();
          return;
        }
        const rect = tiltEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        // Clamp tilt cleanly to <= 2.5 deg
        rotY(nx * 5);
        rotX(-ny * 5);
        imgX?.(-nx * 10);
        imgY?.(-ny * 8);
      };

      tiltEl.addEventListener("pointermove", onPointerMove, { passive: true });
      tiltEl.addEventListener("pointerleave", resetAll);

      cleanupFn = () => {
        tiltEl.removeEventListener("pointermove", onPointerMove);
        tiltEl.removeEventListener("pointerleave", resetAll);
        gsap.set(tiltEl, { clearProps: "transform" });
        if (parallaxEl) gsap.set(parallaxEl, { clearProps: "transform" });
      };
    });

    return () => {
      cancelled = true;
      cleanupFn?.();
    };
  }, []);

  const canRenderImage = !item.isPlaceholder && hasLocalAsset && !imgFailed;
  const isPreviewable = canRenderImage && Boolean(onOpenPreview);

  const cardInner = (
    <div ref={tiltRef} className="flex h-full flex-col justify-between will-change-transform">
      {/* Subtle red top highlight sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover/card:scale-x-100"
      />

      {/* Certificate / Document Preview Frame */}
      <div
        data-card-image-mask
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg"
      >
        {canRenderImage ? (
          <div ref={imgParallaxRef} className="relative h-full w-full">
            <Image
              src={item.imagePath}
              alt={`${item.title} — ${item.category}`}
              fill
              sizes="(max-width: 767px) 84vw, (max-width: 1023px) 46vw, 30vw"
              onError={() => setImgFailed(true)}
              className="object-cover transition-transform duration-500 ease-[var(--ease-standard)] group-hover/card:scale-[1.06]"
            />
          </div>
        ) : (
          <div className="bg-brutal-grid flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 text-center">
            <FileClock
              className="h-5 w-5 text-text-muted transition-colors group-hover/card:text-accent"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-text-primary">
              DOCUMENTATION PENDING
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
              {item.status}
            </span>
          </div>
        )}

        {/* Top-left Red Index Number */}
        <span className="absolute left-3 top-3 z-10 border border-border-strong bg-bg-deep px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-accent">
          {item.index}
        </span>

        {/* Top-right Minimal Expand Arrow */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute right-3 top-3 z-10 inline-flex h-7 w-7 items-center justify-center border border-border bg-bg-deep/90 text-text-secondary transition-all duration-200",
            isPreviewable
              ? "group-hover/card:border-accent group-hover/card:bg-accent group-hover/card:text-text-inverse"
              : "opacity-60"
          )}
        >
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
        </span>
      </div>

      {/* Metadata Body */}
      <div
        data-card-body
        className="flex flex-1 flex-col justify-between gap-3 p-4"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[9.5px] uppercase tracking-[0.12em] text-text-secondary">
              {item.category}
            </span>
            <span
              className={cn(
                "shrink-0 border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em]",
                STATUS_BADGE_CLASSES[item.verificationStatus]
              )}
            >
              {item.verificationStatus}
            </span>
          </div>

          <h3 className="font-display text-sm font-bold uppercase tracking-tight text-text-primary transition-transform duration-200 group-hover/card:-translate-y-0.5 md:text-base">
            {item.title}
          </h3>

          <p className="line-clamp-2 font-sans text-xs leading-relaxed text-text-secondary">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-border/70 pt-2.5 font-mono text-[10px] text-text-muted">
          <span>{item.accountSize ?? "STATUS RECORD"}</span>
          <span className="transition-colors group-hover/card:text-accent">
            {isPreviewable ? "OPEN PREVIEW" : "AWAITING UPLOAD"}
          </span>
        </div>
      </div>
    </div>
  );

  const wrapperClass = cn(
    "group/card relative flex h-full w-full flex-col border border-border bg-surface text-left transition-colors duration-200 hover:border-accent",
    "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
  );

  if (isPreviewable) {
    return (
      <button
        type="button"
        onClick={() => onOpenPreview?.(item)}
        className={wrapperClass}
        aria-label={`Preview ${item.title} (${item.category})`}
      >
        {cardInner}
      </button>
    );
  }

  return (
    <article className={wrapperClass} aria-label={item.title}>
      {cardInner}
    </article>
  );
}
