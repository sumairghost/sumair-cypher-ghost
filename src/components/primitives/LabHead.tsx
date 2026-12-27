import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { HeadingReveal } from "@/components/motion/HeadingReveal";

interface LabHeadProps {
  index: string;
  /** mono uppercase kicker — the discipline, e.g. "Calisthenics & Strength" */
  kicker: string;
  /** serif headline — the lab name */
  title: string;
  right?: ReactNode;
}

/** Compact editorial opener used by the individual lab rooms. */
export function LabHead({ index, kicker, title, right }: LabHeadProps) {
  return (
    <div>
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="label-caps-sm text-brass">{index}</span>
          <span aria-hidden className="h-px w-10 bg-brass/40" />
          <span className="label-caps-sm text-stone">{kicker}</span>
        </div>
        <span aria-hidden className="mt-6 block h-px w-full bg-line" />
      </Reveal>
      <div className="mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <HeadingReveal
          as="h2"
          text={title}
          className="font-display text-[2.1rem] font-medium leading-[1.02] tracking-[0.02em] text-ivory sm:text-5xl"
        />
        {right}
      </div>
    </div>
  );
}
