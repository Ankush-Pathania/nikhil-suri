"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeMode = "dark" | "light";

const STORAGE_KEY = "ns-theme";

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

/**
 * Minimal black-and-white theme toggle inspired by the reference header.
 * Defaults to dark mode during SSR and syncs persisted preference post-mount.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      const frame = window.requestAnimationFrame(() => setTheme(saved));
      return () => window.cancelAnimationFrame(frame);
    }
    applyTheme("dark");
    return undefined;
  }, []);

  function toggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      onClick={toggleTheme}
      className={cn(
        "group relative inline-flex h-[22px] w-[42px] shrink-0 items-center rounded-full border-[1.5px] border-text-primary bg-bg-deep p-[2px] transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-4 w-4 items-center justify-center rounded-full bg-text-primary text-text-inverse transition-transform duration-200 ease-[var(--ease-standard)]",
          isLight ? "translate-x-[18px]" : "translate-x-0"
        )}
      >
        {isLight ? (
          <Sun className="h-2.5 w-2.5 stroke-[2.4]" />
        ) : (
          <Moon className="h-2.5 w-2.5 stroke-[2.4]" />
        )}
      </span>
    </button>
  );
}
