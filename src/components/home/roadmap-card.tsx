"use client";

import Link from "next/link";
import { RoadmapIconView } from "@/components/layout/roadmap-icon";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";
import { percent, type RoadmapSummary } from "@/lib/roadmap";
import { cn } from "@/lib/utils";

export function RoadmapCard({ roadmap }: { roadmap: RoadmapSummary }) {
  const { ready, countDone } = useProgress();
  const soon = roadmap.status === "soon";
  const total = roadmap.itemIds.length;
  const done = countDone(roadmap.itemIds);
  const pct = percent(done, total);

  return (
    <Link
      href={`/roadmaps/${roadmap.slug}`}
      className={cn(
        "flex flex-col gap-2.5 rounded-xl border bg-card p-5 text-card-foreground shadow-xs transition hover:-translate-y-0.5 hover:border-primary/40",
        soon && "opacity-70",
      )}
    >
      <span className="grid size-9 place-items-center rounded-lg bg-accent text-accent-foreground">
        <RoadmapIconView name={roadmap.icon} className="size-5" />
      </span>
      <h3 className="text-base font-semibold">{roadmap.title}</h3>
      <p className="flex-1 text-sm text-muted-foreground">
        {roadmap.description}
      </p>
      {soon ? (
        <p className="text-xs text-muted-foreground">Coming soon</p>
      ) : (
        <div className={cn("transition-opacity", !ready && "opacity-0")}>
          <Progress
            value={ready ? pct : 0}
            className="h-1.5"
            aria-label={`${roadmap.title} progress`}
          />
          <p className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>
              {done} of {total} done
            </span>
            <span className="tabular-nums">{pct}%</span>
          </p>
        </div>
      )}
    </Link>
  );
}
