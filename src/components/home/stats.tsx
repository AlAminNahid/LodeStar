"use client";

import { useProgress } from "@/hooks/use-progress";
import type { RoadmapSummary } from "@/lib/roadmap";
import { cn } from "@/lib/utils";

export function Stats({ live }: { live: RoadmapSummary[] }) {
  const { ready, countDone } = useProgress();

  const totalItems = live.reduce((n, s) => n + s.itemIds.length, 0);
  const completed = live.reduce((n, s) => n + countDone(s.itemIds), 0);
  const problemIds = live.flatMap((s) => s.problemIds);
  const solved = countDone(problemIds);

  const stats = [
    { value: live.length, label: "Roadmaps live", loads: false },
    { value: totalItems, label: "Topics and problems", loads: false },
    { value: completed, label: "Completed", loads: true },
    {
      value: `${solved}/${problemIds.length}`,
      label: "LeetCode solved",
      loads: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border bg-card px-4 py-3.5">
          <b
            className={cn(
              "block text-2xl font-semibold tabular-nums transition-opacity",
              s.loads && !ready && "opacity-0",
            )}
          >
            {s.value}
          </b>
          <span className="text-sm text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
