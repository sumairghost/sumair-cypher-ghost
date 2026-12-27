import Image from "next/image";
import { ABOUT } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";
import { HeadingReveal } from "@/components/motion/HeadingReveal";

export function About() {
  return (
    <section id="about" className="relative py-20 md:py-40">
      <div className="container-editorial grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-24">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="label-caps-sm text-brass">01</span>
              <span aria-hidden className="h-px w-10 bg-brass/40" />
              <span className="label-caps-sm text-stone">About</span>
            </div>
            <span aria-hidden className="mt-6 block h-px w-full bg-line" />
          </Reveal>

          <HeadingReveal
            as="h2"
            text={ABOUT.lead}
            className="mt-9 font-display text-3xl font-medium leading-[1.15] text-ivory sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
          />

          <div className="mt-9 max-w-xl space-y-6">
            {ABOUT.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.12 + i * 0.1}>
                <p className="text-[15px] leading-[1.95] text-stone">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-12 flex items-center gap-4">
              <span aria-hidden className="h-px w-12 bg-line-2" />
              <span className="label-caps-sm text-faint">Est. MMXXVI</span>
            </div>
          </Reveal>
        </div>

        {/* identity card */}
        <Reveal delay={0.2} y={34}>
          <div
            data-cursor="hover"
            className="group relative overflow-hidden rounded-[4px] border border-line bg-espresso transition-all duration-700 hover:-translate-y-1 hover:border-line-2"
          >
            <Image
              src="/images/walnut-grain.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover opacity-[0.14] transition-opacity duration-700 group-hover:opacity-[0.2]"
            />
            <div className="relative p-6 sm:p-8 md:p-11">
              <div className="flex items-center justify-between">
                <span className="label-caps-sm text-brass">Identity</span>
                <span aria-hidden className="size-1.5 rotate-45 border border-brass/50 bg-brass/10" />
              </div>

              <p className="mt-9 font-display text-[clamp(2rem,9vw,2.6rem)] font-medium leading-none tracking-[0.08em] text-ivory sm:tracking-[0.1em]">
                {ABOUT.identity.name}
              </p>
              <p className="label-caps mt-3 text-taupe">{ABOUT.identity.alias}</p>

              <div className="my-9 h-px bg-line" />

              <ul className="grid grid-cols-1 gap-x-6 gap-y-4 min-[420px]:grid-cols-2">
                {ABOUT.identity.roles.map((role) => (
                  <li key={role} className="flex items-center gap-3 text-sm text-parchment">
                    <span aria-hidden className="size-1 rotate-45 bg-brass/70" />
                    {role}
                  </li>
                ))}
              </ul>

              <div className="mt-11 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-5">
                <span className="label-caps-sm text-faint">Personal Hub</span>
                <span className="label-caps-sm text-faint">Vol. 01</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
