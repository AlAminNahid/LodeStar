import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground",
        className,
      )}
    >
      <svg width="100%" height="100%" viewBox="0 0 72 72" aria-hidden="true">
        <path d="M18 12H44L56 24V60H18Z" fill="white" />
        <g className="fill-primary stroke-primary">
          <path
            d="M27 50C27 40 47 44 47 32"
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="27" cy="50" r="5.5" stroke="none" />
          <circle cx="47" cy="31" r="5.5" stroke="none" />
        </g>
      </svg>
    </span>
  );
}
