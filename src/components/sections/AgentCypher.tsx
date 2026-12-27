"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AGENT_CYPHER } from "@/data/site";
import { EASE } from "@/components/motion/Reveal";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink, ButtonDisabled } from "@/components/primitives/ButtonLink";
import { StatusBadge } from "@/components/primitives/StatusBadge";

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

export function AgentCypher() {
  const reduce = useReducedMotion();
  const hasLink = Boolean(AGENT_CYPHER.url);

  return (
    <section id="projects" className="relative py-16 md:py-36">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="flex items-center gap-4"
        >
          <span className="label-caps-sm text-brass">Featured Project</span>
          <span aria-hidden className="h-px flex-1 bg-line" />
          <span className="label-caps-sm text-faint">01</span>
        </motion.div>

        <div className="relative mt-10 overflow-hidden rounded-[6px] border border-line-2 bg-gradient-to-br from-walnut via-espresso to-ink">
          {/* smoked-glass atmosphere, drifting slowly */}
          <div
            aria-hidden
            className={`absolute inset-y-0 right-0 hidden w-[46%] md:block ${
              reduce ? "" : "animate-slow-float"
            }`}
          >
            <Image
              src={AGENT_CYPHER.image ?? "/images/glass-dark.png"}
              alt=""
              fill
              sizes="(min-width: 768px) 46vw, 0vw"
              className="object-cover opacity-30 transition-opacity duration-1000 hover:opacity-40 [mask-image:linear-gradient(to_left,black_30%,transparent_92%)]"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/30 to-transparent"
          />

          <div className="relative grid gap-10 p-6 sm:p-7 md:p-12 lg:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:p-16">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="label-caps-sm text-brass-2">{AGENT_CYPHER.category}</span>
                <span aria-hidden className="h-px w-10 bg-brass/40" />
                <StatusBadge status={AGENT_CYPHER.status} />
              </div>

              <HeadingReveal
                as="h2"
                text={AGENT_CYPHER.title}
                className="mt-8 font-display text-[clamp(2.4rem,11vw,2.9rem)] font-medium leading-[1.0] tracking-[0.03em] text-ivory sm:text-6xl lg:text-[4.4rem]"
              />

              <p className="mt-9 max-w-xl text-[15px] leading-[1.95] text-stone">
                {AGENT_CYPHER.description}
              </p>

              <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-4">
                {hasLink ? (
                  <Magnetic>
                    <ButtonLink
                      href={AGENT_CYPHER.url ?? "#"}
                      variant="solid"
                      external
                      ariaLabel="View the Agent Cypher project (opens in a new tab)"
                    >
                      View Project
                      <ArrowUpRight className="size-4" aria-hidden />
                    </ButtonLink>
                  </Magnetic>
                ) : (
                  <Magnetic>
                    <ButtonDisabled ariaLabel="Agent Cypher project link is not yet available">
                      View Project
                    </ButtonDisabled>
                  </Magnetic>
                )}
                {!hasLink ? (
                  <span className="label-caps-sm text-faint">Link available upon release</span>
                ) : null}
              </div>
            </div>

            <div className="lg:border-l lg:border-line/70 lg:pl-14">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="label-caps-sm text-brass"
              >
                The project explores
              </motion.p>

              <motion.ul
                initial={reduce ? undefined : "hidden"}
                whileInView={reduce ? undefined : "show"}
                viewport={{ once: true, amount: 0.15 }}
                variants={reduce ? undefined : listVariants}
                className="mt-7 grid gap-x-10 sm:grid-cols-2"
              >
                {AGENT_CYPHER.explorations.map((item) => (
                  <motion.li
                    key={item}
                    variants={reduce ? undefined : itemVariants}
                    className="group/item flex items-center gap-3.5 border-b border-line/60 py-3"
                  >
                    <span
                      aria-hidden
                      className="size-1 shrink-0 rotate-45 bg-brass/60 transition-transform duration-500 group-hover/item:rotate-[135deg]"
                    />
                    <span className="text-sm text-parchment">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
