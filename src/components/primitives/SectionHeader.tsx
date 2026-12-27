import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { HeadingReveal } from "@/components/motion/HeadingReveal";

interface SectionHeaderProps {
  index?: string;
  label: string;
  title: string;
  sub?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

/**
 * Editorial section opener: mono index + label over a hairline,
 * followed by a large serif headline with a word reveal.
 */
export function SectionHeader({
  index,
  label,
  title,
  sub,
  align = "left",
  className,
  titleClassName,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto max-w-2xl text-center", className)}>
      <Reveal>
        <div className={cn("flex items-center gap-4", centered && "justify-center")}>
          {index ? <span className="label-caps-sm text-brass">{index}</span> : null}
          <span aria-hidden className="h-px w-10 bg-brass/40" />
          <span className="label-caps-sm text-stone">{label}</span>
        </div>
        {!centered ? <span aria-hidden className="mt-6 block h-px w-full bg-line" /> : null}
      </Reveal>
      <HeadingReveal
        as="h2"
        text={title}
        className={cn(
          "mt-7 font-display text-[2.1rem] font-medium leading-[1.04] tracking-[0.02em] text-ivory sm:text-5xl md:text-[3.4rem]",
          titleClassName
        )}
      />
      {sub ? (
        <Reveal delay={0.18}>
          <p
            className={cn(
              "mt-5 font-display text-lg italic leading-relaxed text-stone md:text-xl",
              centered ? "mx-auto max-w-xl" : "max-w-xl"
            )}
          >
            {sub}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
