"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { APPROACH } from "@/data/site";
import { EASE, Reveal } from "@/components/motion/Reveal";
import { Ornament } from "@/components/primitives/Ornament";

export function Approach() {
  const reduce = useReducedMotion();

  return (
    <section id="approach" aria-label="My approach" className="relative py-20 md:py-44">
      <div className="container-editorial">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-5">
              <span aria-hidden className="h-px w-12 bg-brass/40" />
              <span className="label-caps-sm text-brass">My Approach</span>
              <span aria-hidden className="h-px w-12 bg-brass/40" />
            </div>
          </Reveal>

          {/* the sequence */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: reduce ? 0 : 0.12 } },
            }}
            className="mt-10 flex flex-wrap items-center justify-center md:mt-14 gap-x-5 gap-y-6 md:gap-x-8"
          >
            {APPROACH.sequence.map((word, i) => (
              <span key={word} className="flex items-center gap-5 md:gap-8">
                <span className="inline-block overflow-hidden">
                  <motion.span
                    variants={{
                      hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "60%" },
                      show: { opacity: 1, y: "0%", transition: { duration: 0.9, ease: EASE } },
                    }}
                    className="inline-block font-display text-[clamp(1.6rem,7vw,3.9rem)] font-light uppercase leading-none tracking-[0.08em] text-ivory"
                  >
                    {word}
                  </motion.span>
                </span>
                {i < APPROACH.sequence.length - 1 ? (
                  <ArrowRight
                    className="size-5 shrink-0 text-brass/70 md:size-6"
                    aria-hidden
                  />
                ) : null}
              </span>
            ))}
          </motion.div>

          <Reveal delay={0.15}>
            <Ornament className="mt-10 md:mt-16" />
          </Reveal>

          <div className="mx-auto mt-10 max-w-2xl space-y-7 md:mt-14">
            {APPROACH.statements.map((statement, i) => (
              <Reveal key={statement} delay={0.1 + i * 0.1}>
                <p
                  className={
                    i === 0
                      ? "font-display text-2xl font-light leading-snug text-parchment md:text-[1.75rem]"
                      : "font-display text-xl font-light leading-snug text-parchment/90 md:text-[1.4rem]"
                  }
                >
                  {statement}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="mx-auto mt-12 max-w-xl text-[15px] leading-[2] text-stone">
              {APPROACH.closing}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
