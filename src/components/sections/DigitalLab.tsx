import { DIGITAL_LAB } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { LabHead } from "@/components/primitives/LabHead";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function DigitalLab() {
  return (
    <section
      id="digital-lab"
      className="relative border-y border-line/60 bg-ink-2 py-16 md:py-36"
    >
      <div className="container-editorial grid items-start gap-10 lg:grid-cols-2 lg:gap-24">
        {/* areas panel — sits left for rhythm */}
        <Reveal delay={0.18} y={32} className="lg:order-1">
          <div
            data-cursor="hover"
            className="relative overflow-hidden rounded-[4px] border border-line bg-espresso p-6 transition-colors duration-700 hover:border-line-2 sm:p-7 md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="label-caps-sm text-brass">{DIGITAL_LAB.areasTitle}</span>
              <span aria-hidden className="size-1.5 rotate-45 border border-brass/50" />
            </div>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {DIGITAL_LAB.areas.map((area) => (
                <span
                  key={area}
                  className="inline-flex min-h-10 items-center rounded-[3px] border border-line bg-ink-2 px-4 py-2.5 text-[13px] text-parchment transition-all duration-500 hover:-translate-y-0.5 hover:border-brass/40 hover:text-ivory"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="lg:order-2">
          <LabHead
            index={DIGITAL_LAB.index}
            kicker={DIGITAL_LAB.sub}
            title={DIGITAL_LAB.name}
            right={<StatusBadge status="ACTIVE" />}
          />

          <div className="mt-9 max-w-xl space-y-5">
            {DIGITAL_LAB.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.1 + i * 0.08}>
                <p className="text-[15px] leading-[1.95] text-stone">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <blockquote className="mt-11 border-l border-brass/50 pl-6 md:pl-8">
              {DIGITAL_LAB.closing.map((line, i) => (
                <p
                  key={line}
                  className={
                    i === 0
                      ? "font-display text-xl font-light italic leading-relaxed text-parchment md:text-[1.4rem]"
                      : "mt-2 font-display text-xl font-light italic leading-relaxed text-parchment md:text-[1.4rem]"
                  }
                >
                  {line}
                </p>
              ))}
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
