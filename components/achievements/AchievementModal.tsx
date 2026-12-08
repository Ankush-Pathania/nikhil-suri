"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react";
import type { AchievementItem } from "@/lib/achievements";

export interface AchievementModalProps {
  item: AchievementItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

/**
 * Full-size document preview modal with focus trapping, Escape-to-close,
 * body scroll locking, and Prev/Next keyboard & button navigation.
 */
export function AchievementModal({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: AchievementModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeBtnRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (hasMultiple && e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
        return;
      }
      if (hasMultiple && e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])"
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border-2 border-border-strong bg-bg-deep"
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <span className="bg-accent px-2 py-0.5 font-mono text-xs font-bold text-text-inverse">
              {item.index}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-text-secondary">
              {item.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous document"
                  className="inline-flex h-9 w-9 items-center justify-center border border-border bg-bg text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next document"
                  className="inline-flex h-9 w-9 items-center justify-center border border-border bg-bg text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
              className="inline-flex h-9 w-9 items-center justify-center border border-border-strong bg-bg text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-text-inverse"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body: Document Preview + Metadata */}
        <div className="grid grid-cols-1 overflow-y-auto lg:grid-cols-12">
          <div className="relative min-h-[260px] border-b border-border bg-bg sm:min-h-[380px] lg:col-span-8 lg:min-h-[480px] lg:border-b-0 lg:border-r">
            <Image
              src={item.imagePath}
              alt={`${item.title} document preview`}
              fill
              sizes="(max-width: 1023px) 95vw, 65vw"
              className="object-contain p-3 md:p-5"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 p-5 md:p-6 lg:col-span-4">
            <div className="space-y-4">
              <h3
                id="achievement-modal-title"
                className="font-display text-xl font-bold uppercase tracking-tight text-text-primary md:text-2xl"
              >
                {item.title}
              </h3>

              <p className="font-sans text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>

              <dl className="space-y-3 border-t border-border pt-4 font-mono text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-text-muted">STATUS</dt>
                  <dd className="text-right text-text-primary">{item.status}</dd>
                </div>
                {item.issuer && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">ISSUER</dt>
                    <dd className="text-right text-text-primary">{item.issuer}</dd>
                  </div>
                )}
                {item.date && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">DATE</dt>
                    <dd className="text-right text-text-primary">{item.date}</dd>
                  </div>
                )}
                {item.accountSize && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">SCOPE</dt>
                    <dd className="text-right text-text-primary">
                      {item.accountSize}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <dt className="text-text-muted">VERIFICATION</dt>
                  <dd className="text-right text-accent">
                    {item.verificationStatus}
                  </dd>
                </div>
              </dl>
            </div>

            {item.verificationUrl && (
              <a
                href={item.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-border-strong bg-accent px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-text-inverse transition-brutal hover:bg-text-primary"
              >
                <span>Verify Record</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
