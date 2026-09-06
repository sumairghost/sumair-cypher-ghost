"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Weighted, inertial smooth scrolling.
 * Disabled entirely when the user prefers reduced motion.
 * `anchors` gives every in-page hash link a smooth, offset-aware glide.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.35,
        anchors: { offset: -72, duration: 1.3 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
