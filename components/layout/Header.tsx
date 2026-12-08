"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { MagneticWrap } from "@/components/motion";
import { scrollToTarget } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MobileMenu, type NavItem } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "trading", label: "Trading", href: "#trading" },
  { id: "ventures", label: "Ventures", href: "#ventures" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

/**
 * Minimal double-stroke outlined NS monogram matching the reference's geometric hairline mark.
 */
function MonogramMark() {
  return (
    <svg
      width="38"
      height="26"
      viewBox="0 0 44 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-[24px] w-[36px] text-text-primary transition-colors duration-150 group-hover/logo:text-accent md:h-[26px] md:w-[38px]"
    >
      {/* Outlined geometric N */}
      <path
        d="M2 27V3H6.5L17.5 21V3H21.5V27H17L6 9V27H2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
      {/* Interlocking outlined geometric S */}
      <path
        d="M41.5 8.5V3H26.5V16.5H37.5V23H26.5V27H41.5V13H30.5V7H41.5V8.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/**
 * Transparent editorial header positioned above the hero layers.
 * Preserves understated 13-14px center navigation, left NS monogram, and right theme toggle.
 */
export function Header({ className }: { className?: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target =
      document.getElementById(id) ??
      (id === "journey" ? document.getElementById("proof") : null);
    if (!target) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    scrollToTarget(target);
  }

  return (
    <>
      <header
        data-hero-animate="header"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-40 w-full bg-transparent",
          className
        )}
      >
        <div className="relative flex w-full items-center justify-between px-5 pt-5 md:px-7 md:pt-6 lg:px-8 lg:pt-6">
          {/* Left Corner: Outlined NS Monogram */}
          <MagneticWrap strength={5}>
            <Link
              href="/"
              aria-label="Nikhil Suri Home"
              data-hero-animate="logo"
              className="group/logo pointer-events-auto inline-flex items-center focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              <MonogramMark />
            </Link>
          </MagneticWrap>

          {/* Center Navigation (Desktop & Tablet >= 768px) */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden md:block lg:absolute lg:left-1/2 lg:top-6 lg:-translate-x-1/2"
          >
            <ul className="flex items-center gap-6 lg:gap-8 xl:gap-10">
              {NAV_ITEMS.map((item) => (
                <li key={item.id} data-hero-animate="nav-item">
                  <MagneticWrap strength={5}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className="group/nav relative inline-block py-1 font-sans text-[13px] font-medium tracking-[0.02em] text-text-secondary transition-colors duration-150 hover:text-text-primary focus-visible:text-text-primary md:text-[13.5px]"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-text-primary transition-transform duration-200 ease-out group-hover/nav:scale-x-100 group-focus-visible/nav:scale-x-100"
                      />
                    </a>
                  </MagneticWrap>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Corner: Theme Toggle + Mobile Menu Trigger */}
          <div
            data-hero-animate="controls"
            className="pointer-events-auto flex items-center gap-3"
          >
            <ThemeToggle />

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center text-text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
        onNavigate={handleNavClick}
      />
    </>
  );
}
