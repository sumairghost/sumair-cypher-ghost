import { Compass } from "lucide-react";
import { AERIAL_TECH } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function AerialTech() {
  return (
    <section id="aerial-tech" className="relative py-16 md:py-36">
      <div className="container-editorial grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
        <div className="lg:order-2">
          <LabHead
            index={AERIAL_TECH.index}
            kicker={AERIAL_TECH.sub}
            title={AERIAL_TECH.name}
            right={<StatusBadge status={AERIAL_TECH.status} />}
          />

          <div className="mt-9 max-w-xl space-y-5">
            {AERIAL_TECH.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 + i * 0.08}>
                <p className="text-[15px] leading-[1.95] text-stone">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* future archive panel */}
        <Reveal delay={0.18} y={32} className="lg:order-1">
          <div
            data-cursor="hover"
            className="relative overflow-hidden rounded-[4px] border border-dashed border-line-2 bg-espresso/60 p-6 transition-colors duration-700 hover:border-brass/30 sm:p-7 md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps-sm text-taupe">{AERIAL_TECH.archiveTitle}</span>
              <Compass className="size-4 text-taupe/70" aria-hidden />
            </div>
            <ul className="mt-7 space-y-1">
              {AERIAL_TECH.archive.map((item, i) => (
                <li
                  key={item}
                  className="group/row flex items-baseline gap-5 border-b border-line/50 py-3.5 last:border-0"
                >
                  <span className="font-mono text-[11px] tracking-[0.18em] text-faint">
                    0{i + 1}
                  </span>
                  <span className="text-[15px] text-stone transition-colors duration-500 group-hover/row:text-parchment">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-7 font-display text-base italic text-taupe">
              This room is still taking shape.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
