import Link from "next/link";
import type { RoadmapSummary } from "@/lib/roadmap";
import { LogoMark } from "./logo";
import { SidebarNav } from "./sidebar-nav";

export function SidebarContent({
  summaries,
  onNavigate,
}: {
  summaries: RoadmapSummary[];
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col gap-5 p-3.5">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 px-2 pt-1"
      >
        <LogoMark />
        <span>
          <b className="block text-lg font-semibold leading-tight tracking-tight">
            Trailnotes
          </b>
          <small className="text-xs text-muted-foreground">
            Know what to learn next
          </small>
        </span>
      </Link>
      <SidebarNav summaries={summaries} onNavigate={onNavigate} />
    </div>
  );
}
