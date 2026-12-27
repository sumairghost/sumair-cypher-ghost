import { VISUAL_OPS } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function VisualOps() {
  return (
    <section
      id="visual-ops"
      className="relative border-y border-line/60 bg-ink-2 py-16 md:py-36"
    >
      <div className="container-editorial grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
        <div>
          <LabHead
            index={VISUAL_OPS.index}
            kicker={VISUAL_OPS.sub}
            title={VISUAL_OPS.name}
            right={<StatusBadge status={VISUAL_OPS.status} />}
          />

          <div className="mt-9 max-w-xl space-y-5">
            {VISUAL_OPS.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 + i * 0.08}>
                <p className="text-[15px] leading-[1.95] text-stone">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <p className="mt-11 max-w-xl font-display text-xl font-light italic leading-relaxed text-parchment md:text-[1.4rem]">
              {VISUAL_OPS.closing}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18} y={32}>
          <div
            data-cursor="hover"
            className="relative overflow-hidden rounded-[4px] border border-line bg-espresso p-6 transition-colors duration-700 hover:border-line-2 sm:p-7 md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps-sm text-brass">{VISUAL_OPS.areasTitle}</span>
              <span aria-hidden className="size-1.5 rotate-45 border border-brass/50" />
            </div>
            <ul className="mt-4 divide-y divide-line">
              {VISUAL_OPS.areas.map((area, i) => (
                <li key={area} className="group/row flex items-baseline gap-5 py-4">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-faint">
                    0{i + 1}
                  </span>
                  <span className="text-[15px] text-parchment transition-transform duration-500 group-hover/row:translate-x-1.5">
                    {area}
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
