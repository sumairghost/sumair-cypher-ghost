"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/data/site";
import { EASE } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/primitives/ButtonLink";
import { Ornament } from "@/components/primitives/Ornament";

const ENTER = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE },
});

export function Hero() {
  const reduce = useReducedMotion();
  const letters = SITE.name.split("");

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* — atmosphere: walnut panel, brass falloff, deep vignette — */}
      <div aria-hidden className="absolute inset-0">
        <div className={reduce ? "absolute inset-0" : "absolute inset-0 animate-kenburns"}>
          <Image
            src="/images/hero-texture.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.38]"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-5%,rgba(171,146,89,0.09),transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container-editorial relative z-10 flex flex-1 flex-col items-center justify-center pb-24 pt-28 text-center sm:pb-32 sm:pt-36 [@media(max-height:500px)]:pb-16 [@media(max-height:500px)]:pt-24">
        {/* eyebrow */}
        <motion.div {...ENTER(0.15)} className="flex items-center gap-4">
          <span aria-hidden className="h-px w-8 bg-brass/50" />
          <p className="label-caps-sm text-brass">A Personal Archive</p>
          <span aria-hidden className="h-px w-8 bg-brass/50" />
        </motion.div>

        {/* SUMAIR — letter reveal */}
        <motion.h1
          initial={reduce ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          className="mt-8 font-display font-medium leading-[0.95] text-ivory"
          aria-label={SITE.name}
        >
          <span className="sr-only">{SITE.name}</span>
          <span aria-hidden className="block text-[clamp(2.75rem,16vw,11rem)]">
            {letters.map((letter, i) => (
              <span key={i} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className="inline-block pr-[0.09em] tracking-[0.02em] will-change-transform"
                  initial={reduce ? { opacity: 0 } : { y: "112%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.05, ease: EASE }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </span>
        </motion.h1>

        {/* alias */}
        <motion.p
          {...ENTER(0.85)}
          className="mt-4 font-display text-[clamp(1.15rem,5vw,2.1rem)] font-light italic tracking-[0.1em] text-brass sm:tracking-[0.14em]"
        >
          Cypher Ghost
        </motion.p>

        <motion.div {...ENTER(1)} aria-hidden className="mt-9">
          <Ornament />
        </motion.div>

        {/* roles */}
        <motion.div
          {...ENTER(1.12)}
          className="mt-9 flex max-w-2xl flex-wrap items-center justify-center gap-x-3 gap-y-2"
        >
          {SITE.roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              <span className="label-caps-sm text-stone">{role}</span>
              {i < SITE.roles.length - 1 ? (
                <span aria-hidden className="size-[3px] rotate-45 bg-brass/60" />
              ) : null}
            </span>
          ))}
        </motion.div>

        {/* statement */}
        <motion.p
          {...ENTER(1.28)}
          className="mt-10 max-w-3xl font-display text-[clamp(1.5rem,4vw,2.5rem)] font-light leading-[1.35] text-parchment"
        >
          {SITE.statement}
        </motion.p>

        <motion.p
          {...ENTER(1.42)}
          className="mt-6 max-w-xl text-balance text-sm leading-[1.9] text-stone md:text-[15px]"
        >
          {SITE.intro}
        </motion.p>

        {/* actions */}
        <motion.div
          {...ENTER(1.58)}
          className="mt-10 flex w-full max-w-xs flex-col items-stretch gap-4 sm:mt-12 sm:w-auto sm:max-w-none sm:flex-row sm:items-center"
        >
          <Magnetic className="w-full sm:w-auto">
            <ButtonLink href="#projects" variant="outline" className="w-full sm:w-auto">
              Explore Projects
            </ButtonLink>
          </Magnetic>
          <Magnetic className="w-full sm:w-auto">
            <ButtonLink href="#about" variant="ghost" className="w-full sm:w-auto">
              About Me
            </ButtonLink>
          </Magnetic>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2 }}
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 [@media(max-height:640px)]:hidden"
      >
        <span className="label-caps-sm text-faint">Scroll</span>
        <span className="scroll-cue-line block h-12 w-px bg-line-2" />
      </motion.div>
    </section>
  );
}
