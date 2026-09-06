import { cn } from "@/lib/utils";
import type { LabStatus } from "@/data/site";

const STATUS_STYLE: Record<LabStatus, { dot: string; text: string }> = {
  ACTIVE: { dot: "bg-brass", text: "text-brass" },
  "IN PROGRESS": { dot: "bg-clay", text: "text-clay" },
  "IN DEVELOPMENT": { dot: "bg-brass-2", text: "text-brass-2" },
  INITIALIZING: { dot: "bg-taupe", text: "text-taupe" },
  EXPERIMENTAL: { dot: "bg-olive", text: "text-olive" },
  STANDBY: { dot: "bg-faint", text: "text-taupe" },
};

interface StatusBadgeProps {
  status: LabStatus;
  className?: string;
  ambient?: boolean;
}

/** Small editorial status chip with a quietly breathing indicator dot. */
export function StatusBadge({ status, className, ambient = true }: StatusBadgeProps) {
  const s = STATUS_STYLE[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-line bg-ink/40 px-3.5 py-[7px]",
        className
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", s.dot, ambient && "animate-breathe")}
      />
      <span className={cn("label-caps-sm leading-none", s.text)}>{status}</span>
    </span>
  );
}
