import { ArrowRight } from "lucide-react";
import { PHYSICAL_LAB } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function PhysicalLab() {
  return (
    <section id="physical-lab" className="relative py-24 md:py-36">
      <div className="container-editorial grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
        <div>
          <LabHead
            index={PHYSICAL_LAB.index}
            kicker={PHYSICAL_LAB.sub}
            title={PHYSICAL_LAB.name}
            right={<StatusBadge status={PHYSICAL_LAB.status} />}
          />

          <div className="mt-9 max-w-xl space-y-5">
            {PHYSICAL_LAB.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 + i * 0.08}>
                <p className="text-[15px] leading-[1.95] text-stone">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {/* practice flow */}
          <Reveal delay={0.24}>
            <div className="mt-11">
              <p className="label-caps-sm text-faint">The practice</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-3">
                {PHYSICAL_LAB.flow.map((step, i) => (
                  <span key={step} className="flex items-center gap-3">
                    <span className="rounded-[3px] border border-line bg-ink-2 px-3.5 py-2 label-caps-sm text-parchment transition-colors duration-500 hover:border-line-2 hover:text-ivory">
                      {step}
                    </span>
                    {i < PHYSICAL_LAB.flow.length - 1 ? (
                      <ArrowRight className="size-3.5 text-brass/60" aria-hidden />
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* reserved for future functionality */}
          <Reveal delay={0.32}>
            <div className="mt-12 border-t border-line pt-7">
              <p className="label-caps-sm text-faint">Planned for this room</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
                {PHYSICAL_LAB.planned.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-xs text-taupe">
                    <span aria-hidden className="size-1 rounded-full bg-faint" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* skills panel */}
        <Reveal delay={0.18} y={32}>
          <div
            data-cursor="hover"
            className="relative overflow-hidden rounded-[4px] border border-line bg-espresso p-7 transition-colors duration-700 hover:border-line-2 md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps-sm text-brass">{PHYSICAL_LAB.skillsTitle}</span>
              <span aria-hidden className="size-1.5 rotate-45 border border-brass/50" />
            </div>
            <ul className="mt-5 divide-y divide-line">
              {PHYSICAL_LAB.skills.map((skill, i) => (
                <li key={skill} className="group/row flex items-baseline gap-5 py-[1.15rem]">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-faint">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[1.35rem] leading-snug text-parchment transition-transform duration-500 group-hover/row:translate-x-1.5">
                    {skill}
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
