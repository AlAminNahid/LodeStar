import { cn } from "@/lib/utils";
import type { Difficulty } from "@/types/roadmap";

const styles: Record<Difficulty, string> = {
  Easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300",
  Medium:
    "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  Hard: "bg-orange-100 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles[difficulty],
      )}
    >
      {difficulty}
    </span>
  );
}
