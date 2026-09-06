"use client";

import { useEffect, useRef } from "react";

/**
 * Refined desktop cursor — a small ivory dot with a trailing brass ring.
 * The ring eases behind the pointer and widens over interactive elements.
 * Never mounted on touch devices or for reduced-motion users.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let ringScale = 1;
    let ringScaleTarget = 1;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest(
        'a, button, [role="button"], [data-cursor="hover"], input, textarea, select, label'
      );
      ringScaleTarget = interactive ? 2.1 : 1;
      ring.dataset.active = interactive ? "true" : "false";
    };
    const onDown = () => {
      ringScaleTarget *= 0.62;
    };
    const onUp = () => {
      ringScaleTarget = ring.dataset.active === "true" ? 2.1 : 1;
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    const loop = () => {
      dotX += (targetX - dotX) * 0.4;
      dotY += (targetY - dotY) * 0.4;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ringScale += (ringScaleTarget - ringScale) * 0.14;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-8 rounded-full border border-brass/45 opacity-0 transition-[opacity,border-color] duration-300 will-change-transform data-[active=true]:border-brass/90 md:block"
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-[5px] rounded-full bg-ivory/80 opacity-0 will-change-transform md:block"
      />
    </>
  );
}
