"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  isCoarsePointer,
  loadGsap,
  MOTION_CONFIG,
  prefersReducedMotion,
} from "@/lib/motion";

export interface HeroMotionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Orchestrates Section 01 Controlled Chaos entrance sequence (header stagger,
 * opposing horizontal NIKHIL / SURI split, bottom-up portrait rise & settle,
 * staggered role labels), scroll-driven separation parallax, and subtle mouse depth.
 */
export function HeroMotion({ children, className }: HeroMotionProps) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    let cancelled = false;
    const cleanupFns: Array<() => void> = [];

    loadGsap().then(({ gsap }) => {
      if (cancelled || !rootRef.current) return;

      const mm = gsap.matchMedia();

      const ctx = gsap.context(() => {
        const logo = root.querySelector<HTMLElement>("[data-hero-animate='logo']");
        const navItems = root.querySelectorAll<HTMLElement>(
          "[data-hero-animate='nav-item']"
        );
        const controls = root.querySelector<HTMLElement>(
          "[data-hero-animate='controls']"
        );
        const wordNikhil = root.querySelector<HTMLElement>(
          "[data-hero-animate='word-nikhil']"
        );
        const wordSuri = root.querySelector<HTMLElement>(
          "[data-hero-animate='word-suri']"
        );
        const portraitEl = root.querySelector<HTMLElement>(
          "[data-hero-animate='portrait']"
        );
        const portraitImg = root.querySelector<HTMLElement>(
          "[data-hero-animate='portrait-img']"
        );
        const identityLines = root.querySelectorAll<HTMLElement>(
          "[data-hero-animate='identity-line']"
        );
        const statementEl = root.querySelector<HTMLElement>(
          "[data-hero-animate='statement']"
        );

        const scrollNikhil = root.querySelector<HTMLElement>(
          "[data-hero-scroll='word-nikhil']"
        );
        const scrollSuri = root.querySelector<HTMLElement>(
          "[data-hero-scroll='word-suri']"
        );
        const scrollPortrait = root.querySelector<HTMLElement>(
          "[data-hero-scroll='portrait']"
        );
        const identityWrap = root.querySelector<HTMLElement>(
          "[data-hero-scroll='identity']"
        );
        const statementWrap = root.querySelector<HTMLElement>(
          "[data-hero-scroll='statement']"
        );
        const nameParallax = root.querySelector<HTMLElement>(
          "[data-hero-parallax='name']"
        );
        const portraitParallax = root.querySelector<HTMLElement>(
          "[data-hero-parallax='portrait']"
        );
        const identityParallax = root.querySelector<HTMLElement>(
          "[data-hero-parallax='identity']"
        );
        const statementParallax = root.querySelector<HTMLElement>(
          "[data-hero-parallax='statement']"
        );

        // 1. Initial 4-Stage Editorial Entrance Timeline (~1.5s)
        const tl = gsap.timeline({
          defaults: { ease: MOTION_CONFIG.ease.primary },
        });

        // Stage 01 — Header: Logo drops subtly, nav links stagger, controls fade
        if (logo) {
          tl.fromTo(
            logo,
            { opacity: 0, y: -14 },
            { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
            0
          );
        }

        if (navItems.length > 0) {
          tl.fromTo(
            navItems,
            { opacity: 0, y: -10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.055,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform",
            },
            0.08
          );
        }

        if (controls) {
          tl.fromTo(
            controls,
            { opacity: 0, y: -8 },
            { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
            0.22
          );
        }

        // Stage 02 — Opposing kinetic split typography inside overflow-hidden masks
        if (wordNikhil) {
          tl.fromTo(
            wordNikhil,
            { xPercent: -102, opacity: 0.25 },
            {
              xPercent: 0,
              opacity: 1,
              duration: MOTION_CONFIG.duration.standard,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "transform,opacity",
            },
            0.12
          );
        }

        if (wordSuri) {
          tl.fromTo(
            wordSuri,
            { xPercent: 102, opacity: 0.25 },
            {
              xPercent: 0,
              opacity: 1,
              duration: MOTION_CONFIG.duration.standard,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "transform,opacity",
            },
            0.12
          );
        }

        // Stage 03 — Centered monochrome portrait rises smoothly with scale 1.06 -> 1 (preserve LCP)
        if (portraitEl) {
          tl.fromTo(
            portraitEl,
            { y: 42 },
            {
              y: 0,
              duration: 1.05,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "transform",
            },
            0.16
          );
        }

        if (portraitImg) {
          tl.fromTo(
            portraitImg,
            { scale: 1.06, transformOrigin: "50% 80%" },
            {
              scale: 1,
              duration: MOTION_CONFIG.duration.cinematic,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform",
            },
            0.16
          );
        }

        // Stage 04 — Individual staggered left-to-right role labels + right philosophy
        if (identityLines.length > 0) {
          tl.fromTo(
            identityLines,
            { opacity: 0, x: -24 },
            {
              opacity: 1,
              x: 0,
              duration: 0.65,
              stagger: MOTION_CONFIG.stagger.tight,
              ease: MOTION_CONFIG.ease.primary,
              clearProps: "transform",
            },
            0.34
          );
        }

        if (statementEl) {
          tl.fromTo(
            statementEl,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: MOTION_CONFIG.ease.secondary,
              clearProps: "transform",
            },
            0.46
          );
        }

        // 2. Responsive scrubbed scroll-driven separation (Hero -> About transition)
        mm.add(
          {
            isDesktop: MOTION_CONFIG.breakpoints.desktop,
            isTablet: MOTION_CONFIG.breakpoints.tablet,
            isMobile: MOTION_CONFIG.breakpoints.mobile,
          },
          (context) => {
            const { isDesktop, isTablet } = context.conditions as {
              isDesktop: boolean;
              isTablet: boolean;
            };

            const splitDrift = isDesktop ? 48 : isTablet ? 28 : 14;
            const portraitScaleEnd = isDesktop ? 1.06 : isTablet ? 1.04 : 1.02;

            if (scrollNikhil) {
              gsap.to(scrollNikhil, {
                x: -splitDrift,
                ease: "none",
                scrollTrigger: {
                  trigger: root,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });
            }

            if (scrollSuri) {
              gsap.to(scrollSuri, {
                x: splitDrift,
                ease: "none",
                scrollTrigger: {
                  trigger: root,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });
            }

            if (scrollPortrait) {
              gsap.to(scrollPortrait, {
                yPercent: isDesktop ? 5 : 3,
                scale: portraitScaleEnd,
                transformOrigin: "50% 80%",
                ease: "none",
                scrollTrigger: {
                  trigger: root,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });
            }

            const labelTargets = [identityWrap, statementWrap].filter(
              (el): el is HTMLElement => Boolean(el)
            );
            if (labelTargets.length > 0) {
              gsap.to(labelTargets, {
                y: isDesktop ? -28 : -16,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: root,
                  start: "top top",
                  end: "62% top",
                  scrub: true,
                },
              });
            }
          }
        );

        // 3. Fluid multi-plane opposing pointer parallax on desktop fine pointers
        if (
          !isCoarsePointer() &&
          (portraitParallax || nameParallax || identityParallax || statementParallax)
        ) {
          if (portraitParallax) {
            gsap.set(portraitParallax, { transformPerspective: 1000, force3D: true });
          }
          if (nameParallax) {
            gsap.set(nameParallax, { force3D: true });
          }

          const movePortraitX = portraitParallax
            ? gsap.quickTo(portraitParallax, "x", { duration: 0.9, ease: "power2.out" })
            : null;
          const movePortraitY = portraitParallax
            ? gsap.quickTo(portraitParallax, "y", { duration: 0.9, ease: "power2.out" })
            : null;
          const rotatePortraitY = portraitParallax
            ? gsap.quickTo(portraitParallax, "rotationY", { duration: 1.0, ease: "power2.out" })
            : null;

          const moveNameX = nameParallax
            ? gsap.quickTo(nameParallax, "x", { duration: 1.15, ease: "power2.out" })
            : null;
          const moveNameY = nameParallax
            ? gsap.quickTo(nameParallax, "y", { duration: 1.15, ease: "power2.out" })
            : null;

          const moveIdentityX = identityParallax
            ? gsap.quickTo(identityParallax, "x", { duration: 0.8, ease: "power2.out" })
            : null;
          const moveIdentityY = identityParallax
            ? gsap.quickTo(identityParallax, "y", { duration: 0.8, ease: "power2.out" })
            : null;

          const moveStatementX = statementParallax
            ? gsap.quickTo(statementParallax, "x", { duration: 0.8, ease: "power2.out" })
            : null;
          const moveStatementY = statementParallax
            ? gsap.quickTo(statementParallax, "y", { duration: 0.8, ease: "power2.out" })
            : null;

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const rect = root.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;

            movePortraitX?.(nx * 56); // +-28px
            movePortraitY?.(ny * 26); // +-13px
            rotatePortraitY?.(nx * 4); // +-2deg depth rotation

            moveNameX?.(-nx * 44); // opposing +-22px
            moveNameY?.(-ny * 20); // opposing +-10px

            moveIdentityX?.(nx * 18); // +-9px
            moveIdentityY?.(ny * 10); // +-5px
            moveStatementX?.(nx * 18); // +-9px
            moveStatementY?.(ny * 10); // +-5px
          };

          const onPointerLeave = () => {
            movePortraitX?.(0);
            movePortraitY?.(0);
            rotatePortraitY?.(0);
            moveNameX?.(0);
            moveNameY?.(0);
            moveIdentityX?.(0);
            moveIdentityY?.(0);
            moveStatementX?.(0);
            moveStatementY?.(0);
          };

          root.addEventListener("pointermove", onPointerMove, { passive: true });
          root.addEventListener("pointerleave", onPointerLeave);

          cleanupFns.push(() => {
            root.removeEventListener("pointermove", onPointerMove);
            root.removeEventListener("pointerleave", onPointerLeave);
          });
        }
      }, root);

      cleanupFns.push(() => {
        mm.revert();
        ctx.revert();
      });
    });

    return () => {
      cancelled = true;
      for (const fn of cleanupFns) fn();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-label="Nikhil Suri Introduction"
      className={className}
    >
      {children}
    </section>
  );
}
