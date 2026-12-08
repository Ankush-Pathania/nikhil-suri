"use client";

import { useEffect, useRef, type KeyboardEvent, type Ref } from "react";
import { ArrowUpRight } from "lucide-react";
import { buildEnquiryHref, type ServiceItem } from "@/lib/contact-config";
import {
  loadGsap,
  prefersReducedMotion,
  refreshScrollTriggers,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface ServiceRowProps {
  service: ServiceItem;
  isExpanded: boolean;
  isDisabled: boolean;
  isDevelopment: boolean;
  onToggle: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef?: Ref<HTMLButtonElement>;
}

/**
 * Full-width Neo-Brutalist interactive accordion row with directional red hover fill,
 * rotated arrow transition, GSAP smooth panel reveal + ScrollTrigger refresh,
 * compliance gating, and prefilled enquiry trigger.
 */
export function ServiceRow({
  service,
  isExpanded,
  isDisabled,
  isDevelopment,
  onToggle,
  onKeyDown,
  buttonRef,
}: ServiceRowProps) {
  const triggerId = `service-trigger-${service.id}`;
  const panelId = `service-panel-${service.id}`;
  const enquiryHref = buildEnquiryHref(service);
  const isCompliancePending =
    service.requiresComplianceConfirmation && !service.complianceConfirmed;

  const panelRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    const panel = panelRef.current;
    const body = bodyRef.current;
    if (!panel || isDisabled) return;

    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      if (!isExpanded) {
        panel.style.display = "none";
        panel.style.height = "0px";
      }
      return;
    }

    if (prefersReducedMotion()) {
      panel.style.display = isExpanded ? "block" : "none";
      panel.style.height = isExpanded ? "auto" : "0px";
      if (body) {
        body.style.opacity = isExpanded ? "1" : "0";
        body.style.transform = "none";
      }
      refreshScrollTriggers();
      return;
    }

    let cancelled = false;
    loadGsap().then(({ gsap }) => {
      if (cancelled || !panelRef.current) return;

      gsap.killTweensOf(panel);
      if (body) gsap.killTweensOf(body);

      if (isExpanded) {
        panel.style.display = "block";
        panel.style.overflow = "hidden";
        const targetHeight = panel.scrollHeight;

        gsap.fromTo(
          panel,
          { height: 0, opacity: 0.4 },
          {
            height: targetHeight,
            opacity: 1,
            duration: 0.42,
            ease: "power3.out",
            onComplete: () => {
              panel.style.height = "auto";
              panel.style.overflow = "visible";
              refreshScrollTriggers();
            },
          }
        );

        if (body) {
          gsap.fromTo(
            body,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.34,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }
      } else {
        panel.style.overflow = "hidden";
        const currentHeight = panel.offsetHeight;

        if (body) {
          gsap.to(body, {
            opacity: 0,
            y: -6,
            duration: 0.2,
            ease: "power2.in",
          });
        }

        gsap.fromTo(
          panel,
          { height: currentHeight, opacity: 1 },
          {
            height: 0,
            opacity: 0,
            duration: 0.34,
            ease: "power2.inOut",
            onComplete: () => {
              panel.style.display = "none";
              refreshScrollTriggers();
            },
          }
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isExpanded, isDisabled]);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        data-contact-animate="row-divider"
        className="h-px w-full origin-left bg-border"
      />

      <div
        data-contact-animate="row"
        className={cn(
          "group/row relative overflow-hidden bg-bg-deep transition-colors duration-200",
          isExpanded && "bg-surface/40"
        )}
      >
        {/* Directional red background fill on hover (active rows only) */}
        {!isDisabled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[var(--ease-standard)] group-hover/row:scale-x-100"
          />
        )}

        <h3 className="relative z-10 m-0">
          <button
            ref={buttonRef}
            id={triggerId}
            type="button"
            disabled={isDisabled}
            aria-expanded={!isDisabled ? isExpanded : false}
            aria-controls={!isDisabled ? panelId : undefined}
            aria-disabled={isDisabled || undefined}
            onClick={() => {
              if (!isDisabled) onToggle();
            }}
            onKeyDown={onKeyDown}
            className={cn(
              "flex min-h-[78px] w-full items-center justify-between gap-4 px-2 py-5 text-left transition-colors duration-200 md:min-h-[92px] md:px-4 md:py-6",
              "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[-2px]",
              isDisabled ? "cursor-not-allowed opacity-65" : "cursor-pointer"
            )}
          >
            <div className="flex min-w-0 flex-1 items-baseline gap-4 md:gap-8">
              <span
                className={cn(
                  "shrink-0 font-mono text-xs font-semibold tabular-nums tracking-[0.12em] transition-colors duration-200 md:text-sm",
                  isDisabled
                    ? "text-text-muted"
                    : "text-accent group-hover/row:text-black"
                )}
              >
                {service.index}
              </span>

              <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-4 gap-y-1 transition-transform duration-200 ease-[var(--ease-standard)] group-hover/row:translate-x-2">
                <span
                  className={cn(
                    "font-display text-lg font-bold uppercase tracking-tight transition-colors duration-200 sm:text-2xl md:text-3xl lg:text-[34px]",
                    isDisabled
                      ? "text-text-secondary"
                      : "text-text-primary group-hover/row:text-black"
                  )}
                >
                  {service.title}
                </span>

                <span
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200",
                    isDisabled
                      ? "text-text-muted"
                      : "text-text-secondary group-hover/row:text-black/75"
                  )}
                >
                  {service.categoryLabel}
                </span>

                {isCompliancePending && (
                  <span
                    className={cn(
                      "border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em]",
                      isDisabled
                        ? "border-border text-text-muted"
                        : "border-accent/60 text-accent group-hover/row:border-black group-hover/row:text-black"
                    )}
                  >
                    COMPLIANCE PENDING
                  </span>
                )}
              </div>
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "inline-flex shrink-0 items-center justify-center transition-all duration-300 ease-[var(--ease-standard)]",
                isDisabled
                  ? "text-text-muted"
                  : "text-text-primary group-hover/row:translate-x-1 group-hover/row:-translate-y-0.5 group-hover/row:text-black",
                isExpanded && "rotate-90"
              )}
            >
              <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
            </span>
          </button>
        </h3>

        {/* Expandable Accordion Panel */}
        {!isDisabled && (
          <div
            ref={panelRef}
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            aria-hidden={!isExpanded}
            className="relative z-10 border-t border-border/60 bg-bg-deep text-text-primary"
          >
            <div
              ref={bodyRef}
              className="flex flex-col justify-between gap-5 px-2 py-5 pl-7 md:flex-row md:items-end md:px-4 md:py-6 md:pl-14"
            >
              <p className="max-w-2xl font-sans text-sm leading-relaxed text-text-secondary md:text-[15px]">
                {service.description}
              </p>

              <div className="shrink-0">
                {enquiryHref ? (
                  <a
                    href={enquiryHref}
                    tabIndex={isExpanded ? 0 : -1}
                    target={enquiryHref.startsWith("http") ? "_blank" : undefined}
                    rel={
                      enquiryHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group/link inline-flex items-center gap-1.5 border-b border-accent pb-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent"
                  >
                    <span>LET&apos;S DISCUSS</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  isDevelopment && (
                    <span className="inline-flex items-center gap-2 border border-border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-text-muted">
                      <span>LET&apos;S DISCUSS</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      <span className="text-accent">
                        {isCompliancePending
                          ? "COMPLIANCE REVIEW REQUIRED"
                          : "PENDING CONTACT CONFIG"}
                      </span>
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
