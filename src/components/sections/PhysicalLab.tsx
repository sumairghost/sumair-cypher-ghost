import { ArrowRight } from "lucide-react";
import { PHYSICAL_LAB } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function PhysicalLab() {
  return (
    <section id="physical-lab" className="relative py-16 md:py-36">
      <div className="container-editorial grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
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
                    <span className="inline-flex min-h-10 items-center rounded-[3px] border border-line bg-ink-2 px-3.5 py-2.5 label-caps-sm text-parchment transition-colors duration-500 hover:border-line-2 hover:text-ivory">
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

          {/* personal records */}
          <Reveal delay={0.32}>
            <div className="mt-12 border-t border-line pt-7">
              <p className="label-caps-sm text-faint">{PHYSICAL_LAB.prsTitle}</p>
              <ul className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                {PHYSICAL_LAB.prs.map((pr) => (
                  <li
                    key={pr.label}
                    className="rounded-[3px] border border-line bg-ink-2 px-5 py-4 transition-colors duration-500 hover:border-line-2"
                  >
                    <span className="block font-display text-[1.9rem] font-medium leading-none text-ivory">
                      {pr.value}
                    </span>
                    <span className="mt-2.5 block label-caps-sm leading-relaxed text-stone">
                      {pr.label}
                    </span>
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
            className="relative overflow-hidden rounded-[4px] border border-line bg-espresso p-6 transition-colors duration-700 hover:border-line-2 sm:p-7 md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps-sm text-brass">{PHYSICAL_LAB.skillsTitle}</span>
              <span aria-hidden className="size-1.5 rotate-45 border border-brass/50" />
            </div>
            <ul className="mt-5 divide-y divide-line">
              {PHYSICAL_LAB.skills.map((skill, i) => (
                <li key={skill} className="group/row flex items-baseline gap-4 py-[1.15rem] sm:gap-5">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-faint">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[clamp(1.15rem,5vw,1.35rem)] leading-snug text-parchment transition-transform duration-500 group-hover/row:translate-x-1.5">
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
