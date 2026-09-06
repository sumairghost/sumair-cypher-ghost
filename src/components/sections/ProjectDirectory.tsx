import { ArrowUpRight } from "lucide-react";
import { LABS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatusBadge } from "@/components/primitives/StatusBadge";

const DOT: Record<string, string> = {
  ACTIVE: "bg-brass",
  "IN PROGRESS": "bg-clay",
  INITIALIZING: "bg-taupe",
  EXPERIMENTAL: "bg-olive",
  STANDBY: "bg-faint",
  "IN DEVELOPMENT": "bg-brass-2",
};

export function ProjectDirectory() {
  return (
    <section id="archive" className="relative py-24 md:py-36">
      <div className="container-editorial">
        <SectionHeader
          index="03"
          label="Archive"
          title="Project Directory"
          sub="A living index of every room in the archive — active, in progress, or waiting for its moment."
        />

        {/* — desktop: editorial table — */}
        <Reveal className="mt-16 hidden md:block" y={20}>
          <div className="border-t border-line">
            <div
              className="grid grid-cols-[110px_1.1fr_1.6fr_150px] gap-6 py-4 label-caps-sm text-faint"
              role="row"
            >
              <span>Sector</span>
              <span>Focus</span>
              <span className="sr-only">Details</span>
              <span className="text-right">Status</span>
            </div>

            {LABS.map((lab) => (
              <a
                key={lab.id}
                href={lab.href}
                data-cursor="hover"
                className="group relative grid grid-cols-[110px_1.1fr_1.6fr_150px] items-center gap-6 border-t border-line py-6 transition-colors duration-500 last:border-b hover:bg-espresso/70"
              >
                {/* brass spine */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-brass/70 transition-transform duration-500 group-hover:scale-y-100"
                />
                <span className="pl-4 font-mono text-xs tracking-[0.28em] text-taupe transition-colors duration-500 group-hover:text-brass">
                  {lab.index}
                </span>
                <span className="font-display text-[1.45rem] font-medium leading-snug text-ivory transition-transform duration-500 group-hover:translate-x-1.5">
                  {lab.name}
                </span>
                <span className="text-sm leading-relaxed text-stone">
                  <span className="block text-parchment/90">{lab.focus}</span>
                  <span className="mt-1 block text-[13px] text-taupe opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {lab.description}
                  </span>
                </span>
                <span className="flex items-center justify-end gap-4">
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className={cn("size-1.5 rounded-full animate-breathe", DOT[lab.status])}
                    />
                    <span className="label-caps-sm text-stone">{lab.status}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 -translate-x-1 text-brass opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* — mobile: stacked index cards — */}
        <Stagger className="mt-12 grid gap-4 md:hidden" amount={0.05}>
          {LABS.map((lab) => (
            <StaggerItem key={lab.id} y={20}>
              <a
                href={lab.href}
                aria-label={`${lab.name} — ${lab.status}`}
                className="group relative block overflow-hidden rounded-[4px] border border-line bg-espresso p-5 transition-all duration-500 active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.28em] text-brass/80">
                    {lab.index}
                  </span>
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={cn("size-1.5 rounded-full animate-breathe", DOT[lab.status])}
                    />
                    <span className="label-caps-sm text-stone">{lab.status}</span>
                  </span>
                </div>
                <p className="mt-5 font-display text-2xl font-medium text-ivory">{lab.name}</p>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="text-[13px] leading-relaxed text-stone">{lab.focus}</p>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-taupe transition-all duration-500 group-hover:text-brass"
                    aria-hidden
                  />
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
