"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

interface HeadingRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
}

/**
 * Word-by-word masked reveal for editorial headings.
 * The observer sits on the heading itself (never on the masked children —
 * a translated child inside its own overflow mask is never "intersecting"),
 * and stagger propagates down into each word mask.
 * Screen readers get the plain text.
 */
export function HeadingReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.055,
  amount = 0.4,
}: HeadingRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay },
        },
      }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "112%" },
              show: { opacity: 1, y: "0%", transition: { duration: 0.95, ease: EASE } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </MotionTag>
  );
}
