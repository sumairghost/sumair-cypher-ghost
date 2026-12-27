import Image from "next/image";
import { GHOST } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Ornament } from "@/components/primitives/Ornament";

export function TheGhost() {
  return (
    <section id="ghost" aria-label="The Ghost" className="relative overflow-hidden py-20 md:py-44">
      {/* faint brass falloff behind the words */}
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/images/brass-falloff.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/55 to-ink" />
      </div>

      {/* watermark monogram */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none font-display text-[20rem] font-light italic leading-none text-ivory/[0.03] lg:block"
      >
        CG
      </span>

      <div className="container-editorial relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-5">
              <span aria-hidden className="h-px w-12 bg-brass/40" />
              <span className="label-caps-sm text-brass">The Ghost</span>
              <span aria-hidden className="h-px w-12 bg-brass/40" />
            </div>
          </Reveal>

          <div className="mt-12 space-y-5">
            {GHOST.lines.map((line, i) => (
              <Reveal key={line} delay={0.12 + i * 0.14}>
                <p
                  className={
                    i === 0
                      ? "font-display text-[1.65rem] font-light leading-snug text-ivory sm:text-3xl md:text-[2.4rem]"
                      : "font-display text-[1.65rem] font-light italic leading-snug text-parchment sm:text-3xl md:text-[2.4rem]"
                  }
                >
                  {line}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <Ornament className="my-12" />
          </Reveal>

          <Reveal delay={0.46}>
            <p className="mx-auto max-w-xl text-[15px] leading-[2] text-stone">{GHOST.body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
