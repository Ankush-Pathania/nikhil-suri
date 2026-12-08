"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: readonly NavItem[];
  onNavigate: (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => void;
}

/**
 * Full-screen Neo-Brutalist mobile navigation overlay with Escape support and scroll lock.
 */
export function MobileMenu({
  open,
  onClose,
  items,
  onNavigate,
}: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-50 flex flex-col justify-between bg-bg-deep px-6 py-6 text-text-primary transition-opacity duration-200 md:hidden",
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      )}
    >
      <div className="flex items-center justify-between">
        <span className="type-mono-label text-accent">NAVIGATION</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-border-strong text-text-primary transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile sections" className="my-auto py-8">
        <ul className="flex flex-col divide-y divide-border border-y border-border">
          {items.map((item, idx) => (
            <li key={item.id}>
              <a
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => {
                  onNavigate(e, item.id);
                  onClose();
                }}
                className="group flex items-baseline justify-between py-5 font-display text-3xl font-bold uppercase tracking-tight text-text-primary transition-colors hover:text-accent"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-text-secondary transition-colors group-hover:text-accent">
                  0{idx + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="type-mono-label text-text-secondary">NIKHIL SURI</span>
        <span className="type-mono-label text-accent">TRADER // BUILDER</span>
      </div>
    </div>
  );
}
