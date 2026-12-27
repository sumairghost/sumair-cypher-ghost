import { FOOTER } from "@/data/site";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink-2">
      <div className="container-editorial py-14 md:py-24">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(1.35rem,6vw,3.4rem)] font-medium leading-tight tracking-[0.05em] text-ivory">
              {"SUMAIR "}
              <span className="text-brass">{"//"}</span>
              {" CYPHER GHOST"}
            </p>
            <p className="mt-4 font-display text-lg italic text-stone md:text-xl">
              {FOOTER.statement}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {FOOTER.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative inline-flex min-h-10 items-center label-caps-sm py-2.5 text-taupe transition-colors duration-500 hover:text-brass"
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-brass/60 transition-transform duration-500 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-caps-sm text-faint">{FOOTER.copyright}</p>
          <a
            href="#home"
            className="group inline-flex min-h-10 items-center label-caps-sm py-2.5 text-taupe transition-colors duration-500 hover:text-brass"
          >
            Back to top
            <span
              aria-hidden
              className="ml-2 inline-block transition-transform duration-500 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
