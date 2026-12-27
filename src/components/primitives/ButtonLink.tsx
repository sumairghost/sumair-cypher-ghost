import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/motion/Magnetic";

type Variant = "outline" | "ghost" | "solid" | "disabled";

const BASE =
  "inline-flex min-h-12 select-none items-center justify-center gap-3 rounded-[3px] px-6 py-3.5 text-center label-caps transition-all duration-500 ease-out sm:px-7";

const VARIANTS: Record<Variant, string> = {
  outline:
    "border border-brass/50 text-ivory hover:-translate-y-[2px] hover:border-brass hover:bg-brass/[0.07] active:translate-y-0 active:scale-[0.98]",
  ghost:
    "border border-line text-stone hover:-translate-y-[2px] hover:border-line-2 hover:text-ivory active:translate-y-0 active:scale-[0.98]",
  solid:
    "border border-brass bg-brass text-ink hover:-translate-y-[2px] hover:bg-brass-2 active:translate-y-0 active:scale-[0.98]",
  disabled:
    "border border-line text-faint cursor-not-allowed",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Exclude<Variant, "disabled">;
  className?: string;
  magnetic?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

interface ButtonDisabledProps {
  children: React.ReactNode;
  className?: string;
  magnetic?: boolean;
  ariaLabel?: string;
}

function Inner({
  href,
  children,
  variant = "outline",
  className,
  external,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(BASE, VARIANTS[variant], className)}
    >
      {children}
    </a>
  );
}

/** Refined rectangular button — brass hairline, quiet hover lift. */
export function ButtonLink(props: ButtonLinkProps) {
  if (props.magnetic) {
    return (
      <Magnetic>
        <Inner {...props} />
      </Magnetic>
    );
  }
  return <Inner {...props} />;
}

/** Present-but-dormant action — used while a project link awaits release. */
export function ButtonDisabled({ children, className, magnetic, ariaLabel }: ButtonDisabledProps) {
  const el = (
    <button
      type="button"
      disabled
      aria-disabled="true"
      aria-label={ariaLabel}
      className={cn(BASE, VARIANTS.disabled, className)}
    >
      {children}
    </button>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
