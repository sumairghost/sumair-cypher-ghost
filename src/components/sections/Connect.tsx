import { ArrowUpRight, Github, Instagram, Mail } from "lucide-react";
import { CONNECT } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { Ornament } from "@/components/primitives/Ornament";

const ICONS = {
  github: Github,
  instagram: Instagram,
  mail: Mail,
} as const;

export function Connect() {
  return (
    <section id="connect" className="relative py-20 md:py-44">
      {/* faint brass light rising from below */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_110%,rgba(171,146,89,0.07),transparent_75%)]"
      />

      <div className="container-editorial relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-5">
              <span aria-hidden className="h-px w-12 bg-brass/40" />
              <span className="label-caps-sm text-brass">Connect</span>
              <span aria-hidden className="h-px w-12 bg-brass/40" />
            </div>
          </Reveal>

          <HeadingReveal
            as="h2"
            text="Find my work"
            className="mt-9 font-display text-[2.6rem] font-medium sm:text-5xl leading-none tracking-[0.02em] text-ivory md:text-6xl"
          />

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-md text-[15px] leading-[1.9] text-stone">
              The build continues elsewhere — follow the work, or write directly.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 max-w-3xl md:mt-16">
          {CONNECT.links.map((link, i) => {
            const Icon = ICONS[link.kind];
            return (
              <Reveal key={link.href} delay={0.1 + i * 0.1} y={22}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={
                    link.external
                      ? `${link.platform} — ${link.handle} (opens in a new tab)`
                      : `Email ${link.handle}`
                  }
                  data-cursor="hover"
                  className="group relative flex min-h-[4.5rem] items-center gap-4 overflow-hidden border-t border-line py-6 sm:gap-8 md:py-9 transition-colors duration-500 last:border-b hover:border-line-2"
                >
                  {/* hover wash */}
                  <span
                    aria-hidden
                    className="absolute inset-0 origin-bottom scale-y-0 bg-espresso/80 transition-transform duration-500 group-hover:scale-y-100"
                  />

                  <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-stone transition-all duration-500 group-hover:border-brass/60 group-hover:text-brass md:size-12">
                    <Icon className="size-[18px]" aria-hidden />
                  </span>

                  <span className="relative min-w-0 flex-1">
                    <span className="label-caps-sm block text-taupe transition-colors duration-500 group-hover:text-brass">
                      {link.platform}
                    </span>
                    <span className="mt-1.5 block break-all font-display text-[1.05rem] font-medium leading-snug text-ivory transition-transform duration-500 group-hover:translate-x-1.5 min-[420px]:text-xl sm:break-normal sm:text-2xl md:text-[1.7rem]">
                      {link.handle}
                    </span>
                  </span>

                  <span
                    aria-hidden
                    className="relative flex size-9 shrink-0 items-center justify-center text-taupe transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brass"
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.4}>
          <Ornament className="mt-16" />
        </Reveal>
      </div>
    </section>
  );
}
