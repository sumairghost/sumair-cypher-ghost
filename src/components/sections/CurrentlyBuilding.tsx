import { BUILDING } from "@/data/site";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { StatusBadge } from "@/components/primitives/StatusBadge";

export function CurrentlyBuilding() {
  return (
    <section
      id="building"
      aria-label="Currently building"
      className="relative border-y border-line/60 bg-ink-2 py-16 md:py-36"
    >
      <div className="container-editorial">
        <SectionHeader
          index="04"
          label="Now"
          title="Currently Building"
          sub="The work on the desk right now — each piece evolving at its own pace."
        />

        <Stagger className="mt-10 grid gap-5 md:mt-16 sm:grid-cols-2 xl:grid-cols-4" amount={0.1}>
          {BUILDING.items.map((item) => (
            <StaggerItem key={item.title} y={26}>
              <div
                data-cursor="hover"
                className="group flex h-full flex-col rounded-[4px] border border-line bg-espresso p-5 transition-all sm:p-6 duration-500 hover:-translate-y-1 hover:border-line-2 hover:bg-walnut md:p-7"
              >
                <StatusBadge status={item.status} />
                <h3 className="mt-7 font-display text-[1.45rem] font-medium leading-snug text-ivory transition-colors duration-500 group-hover:text-parchment">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.85] text-stone">{item.description}</p>
                <span
                  aria-hidden
                  className="mt-auto block pt-7 after:block after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brass/40 after:transition-transform after:duration-700 group-hover:after:scale-x-100"
                />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
