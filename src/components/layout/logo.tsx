import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-[10px] bg-primary text-primary-foreground",
        className,
      )}
    >
      <svg width="26" height="26" viewBox="0 0 72 72" aria-hidden="true">
        <path
          d="M36 10 L41.5 30.5 L62 36 L41.5 41.5 L36 62 L30.5 41.5 L10 36 L30.5 30.5 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
