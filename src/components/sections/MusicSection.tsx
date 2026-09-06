import { MUSIC } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { Ornament } from "@/components/primitives/Ornament";

export function MusicSection() {
  return (
    <section
      id="music"
      aria-label="Music"
      className="relative border-y border-line/60 bg-ink-2 py-24 md:py-36"
    >
      {/* barely-there light falloff */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_50%,rgba(171,146,89,0.05),transparent_75%)]"
      />

      <div className="container-editorial relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-5">
              <span aria-hidden className="h-px w-12 bg-brass/40" />
              <span className="label-caps-sm text-brass">06 — Sound</span>
              <span aria-hidden className="h-px w-12 bg-brass/40" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 text-[15px] leading-[2] text-stone">{MUSIC.paragraph}</p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-10 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2">
              {MUSIC.genres.map((genre, i) => (
                <span key={genre} className="flex items-baseline gap-4">
                  <span className="font-display text-xl font-light italic text-parchment md:text-2xl">
                    {genre}
                  </span>
                  {i < MUSIC.genres.length - 1 ? (
                    <span aria-hidden className="size-[3px] translate-y-[-4px] rotate-45 bg-brass/50" />
                  ) : null}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <Ornament className="mt-14" />
          </Reveal>

          <Reveal delay={0.4}>
            <p className="mt-8 label-caps-sm text-faint">{MUSIC.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
