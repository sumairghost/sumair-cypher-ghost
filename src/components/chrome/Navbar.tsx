"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/Reveal";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 32, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scrollspy — the active room is the last nav section whose top has
     crossed a marker line at 42% of the viewport height. Deterministic,
     even for keyboard jumps and instant anchors. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const marker = window.innerHeight * 0.42;
      let current = NAV_LINKS[0].href.slice(1);
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = link.href.slice(1);
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Lock the page while the mobile menu is open. */
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, lenis]);

  const go = useCallback(
    (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      setOpen(false);
      if (lenis) {
        lenis.scrollTo(href, { offset: -68, duration: 1.35 });
      } else {
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-editorial flex h-16 items-center justify-between">
          <a
            href="#home"
            onClick={go("#home")}
            aria-label="Sumair — Cypher Ghost, back to top"
            className="group flex min-h-11 items-center gap-3"
          >
            <span className="font-display text-xl font-semibold leading-none tracking-[0.18em] text-ivory sm:text-[1.35rem] sm:tracking-[0.24em]">
              SUMAIR
            </span>
            <span className="label-caps-sm hidden text-taupe transition-colors duration-500 group-hover:text-brass sm:block">
              CYpher Ghost
            </span>
          </a>

          <nav className="hidden items-center gap-5 lg:gap-9 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const id = link.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={go(link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative py-3 label-caps-sm transition-colors duration-500",
                    isActive ? "text-brass" : "text-stone hover:text-ivory"
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -bottom-px left-0 h-px w-full origin-left bg-brass/70 transition-transform duration-500",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[60] -mr-2 flex size-11 items-center justify-center md:hidden"
          >
            <span
              aria-hidden
              className={cn(
                "absolute h-px w-6 bg-ivory transition-all duration-500",
                open ? "rotate-45" : "-translate-y-[4px]"
              )}
            />
            <span
              aria-hidden
              className={cn(
                "absolute h-px w-6 bg-ivory transition-all duration-500",
                open ? "-rotate-45" : "translate-y-[4px]"
              )}
            />
          </button>
        </div>

        {/* whisper-thin reading progress */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="h-px origin-left bg-brass/40"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[55] flex flex-col bg-ink/[0.985] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <div className="container-editorial flex flex-1 flex-col justify-center overflow-y-auto pb-8 pt-20">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{ delay: 0.09 + i * 0.06, duration: 0.65, ease: EASE }}
                  className="border-b border-line/70"
                >
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    className="group flex min-h-14 items-baseline gap-5 py-4"
                  >
                    <span className="label-caps-sm text-faint transition-colors duration-500 group-hover:text-brass">
                      0{i + 1}
                    </span>
                    <span className="font-display text-3xl font-medium text-parchment sm:text-4xl transition-colors duration-500 group-hover:text-brass">
                      {link.label}
                    </span>
                  </a>
                </motion.div>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="container-editorial pb-10 label-caps-sm text-faint"
            >
              Building in the open. Experimenting in the dark.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
