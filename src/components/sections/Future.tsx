import { FUTURE } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";

export function Future() {
  return (
    <section
      id="future"
      aria-label="Future"
      className="relative border-t border-line/60 bg-ink-2 py-24 md:py-36"
    >
      <div className="container-editorial grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <LabHead
            index="05"
            kicker="Continuously evolving"
            title="Future"
            right={
              <span className="flex items-center gap-2.5 rounded-full border border-line px-3.5 py-[7px]">
                <span
                  aria-hidden
                  className="size-1.5 animate-breathe rounded-full bg-brass"
                />
                <span className="label-caps-sm leading-none text-brass">Evolving</span>
              </span>
            }
          />

          <div className="mt-9 max-w-xl space-y-5">
            <Reveal>
              <p className="font-display text-2xl font-light leading-snug text-parchment md:text-[1.7rem]">
                {FUTURE.paragraph}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[15px] leading-[1.95] text-stone">{FUTURE.paragraph2}</p>
            </Reveal>
          </div>

          {/* slowly sweeping hairline — the quiet signal of a living site */}
          <Reveal delay={0.2}>
            <div aria-hidden className="mt-12 h-px w-full hairline-sweep" />
          </Reveal>
        </div>

        <Reveal delay={0.18} y={30}>
          <div>
            <p className="label-caps-sm text-brass">{FUTURE.listTitle}</p>
            <ul className="mt-6 grid gap-x-12 sm:grid-cols-2">
              {FUTURE.list.map((item, i) => (
                <li
                  key={item}
                  className="group/row flex items-baseline gap-4 border-b border-line/70 py-3.5"
                >
                  <span className="font-mono text-[10px] tracking-[0.25em] text-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] text-stone transition-colors duration-500 group-hover/row:text-parchment">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
