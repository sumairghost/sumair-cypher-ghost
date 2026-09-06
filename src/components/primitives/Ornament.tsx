import { cn } from "@/lib/utils";

/** Small centered ornament — hairline, brass diamond, hairline. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-3", className)}>
      <span className="h-px w-14 bg-line-2" />
      <span className="size-[5px] rotate-45 border border-brass/60 bg-brass/20" />
      <span className="h-px w-14 bg-line-2" />
    </div>
  );
}
