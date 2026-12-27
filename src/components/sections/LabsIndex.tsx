import { ArrowUpRight } from "lucide-react";
import type { Lab } from "@/data/site";
import { LABS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatusBadge } from "@/components/primitives/StatusBadge";

function LabCard({ lab, wide = false }: { lab: Lab; wide?: boolean }) {
  return (
    <StaggerItem className={cn(wide && "md:col-span-2 lg:col-span-3")} y={30}>
      <a
        href={lab.href}
        data-cursor="hover"
        aria-label={`${lab.name} — status ${lab.status}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-espresso p-5 transition-all sm:p-6 duration-500 hover:-translate-y-1 hover:border-line-2 hover:bg-walnut md:p-8"
      >
        {/* quiet brass corner tick on hover */}
        <span
          aria-hidden
          className="absolute right-0 top-0 size-10 translate-x-5 -translate-y-5 rotate-45 bg-brass/[0.06] transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-4"
        />

        {wide ? (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs tracking-[0.22em] text-brass/80 transition-colors duration-500 group-hover:text-brass">
                  {lab.index}
                </span>
                <span aria-hidden className="h-px w-10 bg-line-2" />
                <StatusBadge status={lab.status} />
              </div>
              <h3 className="mt-7 font-display text-[1.75rem] font-medium text-ivory transition-colors duration-500 group-hover:text-parchment">
                {lab.name}
              </h3>
            </div>
            <div className="max-w-lg">
              <p className="text-sm leading-[1.85] text-stone">{lab.description}</p>
              <div className="mt-6 flex items-center justify-between lg:justify-end lg:gap-8">
                <span className="label-caps-sm text-faint transition-colors duration-500 group-hover:text-brass/80">
                  Enter the room
                </span>
                <ArrowUpRight
                  className="size-4 text-taupe transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-6">
              <span className="font-mono text-xs tracking-[0.22em] text-brass/80 transition-colors duration-500 group-hover:text-brass">
                {lab.index}
              </span>
              <StatusBadge status={lab.status} />
            </div>
            <h3 className="mt-9 font-display text-2xl font-medium text-ivory transition-colors duration-500 group-hover:text-parchment">
              {lab.name}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-[1.85] text-stone">{lab.description}</p>
            <div className="mt-auto flex items-center justify-between pt-9">
              <span className="label-caps-sm text-faint transition-colors duration-500 group-hover:text-brass/80">
                Enter the room
              </span>
              <ArrowUpRight
                className="size-4 text-taupe transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                aria-hidden
              />
            </div>
          </>
        )}
      </a>
    </StaggerItem>
  );
}

export function LabsIndex() {
  return (
    <section id="labs" className="relative py-20 md:py-40">
      <div className="container-editorial">
        <SectionHeader
          index="02"
          label="Index"
          title="The Labs"
          sub="The map of my interests — every project, experiment and discipline lives in one of these seven rooms."
        />

        <Stagger className="mt-10 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3" amount={0.08}>
          {LABS.slice(0, 6).map((lab) => (
            <LabCard key={lab.id} lab={lab} />
          ))}
          <LabCard lab={LABS[6]} wide />
        </Stagger>
      </div>
    </section>
  );
}
