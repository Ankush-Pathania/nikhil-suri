import type { ReactNode } from "react";
import { CustomCursor } from "./CustomCursor";
import { ScrollProgress } from "./ScrollProgress";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

export interface MotionProviderProps {
  children: ReactNode;
  enableSmoothScroll?: boolean;
}

/**
 * Top-level client motion shell uniting synchronized Lenis smooth scrolling,
 * minimal 2px top red scroll progress bar, and fine-pointer custom cursor.
 */
export function MotionProvider({
  children,
  enableSmoothScroll = true,
}: MotionProviderProps) {
  return (
    <SmoothScrollProvider enabled={enableSmoothScroll}>
      <ScrollProgress />
      <CustomCursor />
      {children}
    </SmoothScrollProvider>
  );
}
