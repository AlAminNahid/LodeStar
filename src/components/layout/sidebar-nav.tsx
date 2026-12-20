"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/hooks/use-progress";
import { percent, type RoadmapSummary } from "@/lib/roadmap";
import { cn } from "@/lib/utils";

export function SidebarNav({
  summaries,
  onNavigate,
}: {
  summaries: RoadmapSummary[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { ready, countDone, reset } = useProgress();

  const live = summaries.filter((s) => s.status === "live");
  const total = live.reduce((n, s) => n + s.itemIds.length, 0);
  const done = live.reduce((n, s) => n + countDone(s.itemIds), 0);
  const overall = percent(done, total);

  return (
    <>
      <div>
        <p className="mb-1 px-2.5 text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
          Roadmaps
        </p>
        <nav className="flex flex-col gap-0.5" aria-label="Roadmaps">
          {summaries.map((s) => {
            const href = `/roadmaps/${s.slug}`;
            const active = pathname === href;
            const soon = s.status === "soon";
            return (
              <Link
                key={s.slug}
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  active &&
                    "bg-accent font-medium text-accent-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    soon ? "bg-border" : "bg-primary/60",
                  )}
                />
                <span className="flex-1">{s.title}</span>
                {soon ? (
                  <Badge variant="secondary" className="text-[10px]">
                    Soon
                  </Badge>
                ) : (
                  <span
                    className={cn(
                      "text-xs tabular-nums transition-opacity",
                      !ready && "opacity-0",
                    )}
                  >
                    {percent(countDone(s.itemIds), s.itemIds.length)}%
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <div className="rounded-xl bg-accent p-3.5 text-accent-foreground">
          <p className="mb-2 flex justify-between text-xs">
            <span>Overall progress</span>
            <b
              className={cn(
                "font-semibold tabular-nums transition-opacity",
                !ready && "opacity-0",
              )}
            >
              {overall}%
            </b>
          </p>
          <Progress
            value={ready ? overall : 0}
            className="h-1.5"
            aria-label="Overall progress"
          />
          <p className="mt-2.5 text-[11px] leading-snug opacity-80">
            Saved in this browser on this device.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            if (window.confirm("Reset all progress? This cannot be undone.")) {
              reset();
            }
          }}
        >
          Reset progress
        </Button>
      </div>
    </>
  );
}
