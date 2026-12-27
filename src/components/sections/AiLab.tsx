"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AI_LAB } from "@/data/site";
import { EASE, Reveal as RevealText } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function AiLab() {
  const reduce = useReducedMotion();

  return (
    <section id="ai-lab" className="relative py-16 md:py-36">
      <div className="container-editorial">
        <div className="relative overflow-hidden rounded-[6px] border border-line-2 bg-espresso">
          {/* warm light pooling across the panel */}
          <Image
            src="/images/brass-falloff.png"
            alt=""
            fill
            sizes="(min-width: 1216px) 1152px, 100vw"
            className="object-cover opacity-[0.1]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-espresso/70 via-espresso/40 to-ink/85"
          />

          <div className="relative p-6 sm:p-7 md:p-12 lg:p-16">
            <LabHead
              index={AI_LAB.index}
              kicker={AI_LAB.sub}
              title={AI_LAB.name}
              right={<StatusBadge status={AI_LAB.status} />}
            />

            <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div>
                {AI_LAB.paragraphs.map((paragraph, i) => (
                  <RevealText key={paragraph} delay={i * 0.1}>
                    <p className="font-display text-2xl font-light leading-[1.4] text-parchment md:text-[1.85rem] md:leading-[1.4]">
                      {paragraph}
                    </p>
                  </RevealText>
                ))}

                <RevealText delay={0.2}>
                  <p className="mt-9 max-w-md text-[15px] leading-[1.9] text-stone">
                    {AI_LAB.closing}
                  </p>
                </RevealText>

                <RevealText delay={0.3}>
                  <div className="mt-11 flex items-center gap-4 border-t border-line pt-6">
                    <span aria-hidden className="size-1 rotate-45 bg-brass/70" />
                    <span className="label-caps-sm text-faint">
                      Primary focus of current work
                    </span>
                  </div>
                </RevealText>
              </div>

              <div>
                <RevealText>
                  <p className="label-caps-sm text-stone">{AI_LAB.areasTitle}</p>
                </RevealText>
                <motion.ul
                  initial={reduce ? undefined : "hidden"}
                  whileInView={reduce ? undefined : "show"}
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reduce ? undefined : listVariants}
                  className="mt-6 grid gap-x-12 sm:grid-cols-2"
                >
                  {AI_LAB.areas.map((area) => (
                    <motion.li
                      key={area}
                      variants={reduce ? undefined : itemVariants}
                      className="group/item flex items-center gap-4 border-b border-line/70 py-3.5"
                    >
                      <span
                        aria-hidden
                        className="size-1 shrink-0 rotate-45 bg-brass/50 transition-colors duration-500 group-hover/item:bg-brass"
                      />
                      <span className="text-[15px] text-parchment transition-colors duration-500 group-hover/item:text-ivory">
                        {area}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
