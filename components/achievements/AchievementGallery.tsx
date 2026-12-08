"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MagneticWrap } from "@/components/motion";
import type { AchievementItem } from "@/lib/achievements";
import { cn } from "@/lib/utils";
import { AchievementCard } from "./AchievementCard";
import { AchievementModal } from "./AchievementModal";

export interface AchievementGalleryEntry {
  item: AchievementItem;
  hasLocalAsset: boolean;
}

export interface AchievementGalleryProps {
  entries: readonly AchievementGalleryEntry[];
}

/**
 * Horizontally scrollable and pointer-draggable achievement gallery.
 * Uses native scroll + CSS scroll snap on touch devices without hijacking vertical scroll.
 */
export function AchievementGallery({ entries }: AchievementGalleryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(entries.length > 1);
  const [modalItemId, setModalItemId] = useState<string | null>(null);

  const previewableEntries = useMemo(
    () =>
      entries.filter(
        (e) => !e.item.isPlaceholder && e.hasLocalAsset
      ),
    [entries]
  );

  const activeModalIndex = previewableEntries.findIndex(
    (e) => e.item.id === modalItemId
  );
  const activeModalItem =
    activeModalIndex >= 0 ? previewableEntries[activeModalIndex].item : null;

  const updateScrollMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;

    setCanScrollPrev(current > 4);
    setCanScrollNext(maxScroll - current > 4);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(updateScrollMetrics);
    window.addEventListener("resize", updateScrollMetrics);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateScrollMetrics);
    };
  }, [updateScrollMetrics, entries.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-gallery-slide]");
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.75;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  // Lightweight desktop mouse-drag scrolling (touch uses native swipe)
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = trackRef.current;
    if (!el) return;

    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) dragStateRef.current.moved = true;
    el.scrollLeft = dragStateRef.current.startScrollLeft - dx;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = trackRef.current;
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  if (entries.length === 0) {
    return (
      <div className="border border-border bg-surface px-6 py-8 font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
        Verified certificates and redacted trade documentation are pending client submission.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Horizontal Draggable Scroll Track */}
      <div
        ref={trackRef}
        data-achievements-animate="gallery"
        onScroll={updateScrollMetrics}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        tabIndex={0}
        role="region"
        aria-label="Achievements and credentials gallery"
        className={cn(
          "achievements-gallery-track flex gap-4 overflow-x-auto pb-2 select-none focus-visible:outline-2 focus-visible:outline-accent",
          isDragging
            ? "cursor-grabbing snap-none"
            : "cursor-grab snap-x snap-mandatory"
        )}
      >
        {entries.map(({ item, hasLocalAsset }) => (
          <div
            key={item.id}
            data-gallery-slide
            onClickCapture={(e) => {
              if (dragStateRef.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                dragStateRef.current.moved = false;
              }
            }}
            className="w-[84%] shrink-0 snap-start sm:w-[62%] md:w-[calc((100%-16px)/2.15)] lg:w-[calc((100%-48px)/3.25)]"
          >
            <AchievementCard
              item={item}
              hasLocalAsset={hasLocalAsset}
              isDraggingTrack={isDragging}
              onOpenPreview={
                !item.isPlaceholder && hasLocalAsset
                  ? (selected) => setModalItemId(selected.id)
                  : undefined
              }
            />
          </div>
        ))}
      </div>

      {/* Progress Indicator + Previous/Next Controls */}
      <div
        data-achievements-animate="controls"
        className="flex items-center justify-between gap-6 pt-1"
      >
        <div className="flex flex-1 items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
            DRAG OR USE CONTROLS
          </span>
          <div
            aria-hidden="true"
            className="relative h-[2px] flex-1 max-w-xs bg-border"
          >
            <span
              style={{ width: `${Math.max(18, Math.round(progress * 100))}%` }}
              className="block h-full bg-accent transition-[width] duration-150 ease-out"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MagneticWrap strength={4}>
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll to previous achievements"
              className="inline-flex h-9 w-9 items-center justify-center border border-border bg-bg text-text-primary transition-colors hover:border-border-strong hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </MagneticWrap>

          <MagneticWrap strength={4}>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollNext}
              aria-label="Scroll to next achievements"
              className="inline-flex h-9 w-9 items-center justify-center border border-border bg-bg text-text-primary transition-colors hover:border-border-strong hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </MagneticWrap>
        </div>
      </div>

      <AchievementModal
        item={activeModalItem}
        onClose={() => setModalItemId(null)}
        hasMultiple={previewableEntries.length > 1}
        onPrev={() => {
          if (previewableEntries.length === 0) return;
          const prevIdx =
            (activeModalIndex - 1 + previewableEntries.length) %
            previewableEntries.length;
          setModalItemId(previewableEntries[prevIdx].item.id);
        }}
        onNext={() => {
          if (previewableEntries.length === 0) return;
          const nextIdx = (activeModalIndex + 1) % previewableEntries.length;
          setModalItemId(previewableEntries[nextIdx].item.id);
        }}
      />
    </div>
  );
}
