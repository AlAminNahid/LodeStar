"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import type { RoadmapSummary } from "@/lib/roadmap";

export function ContinueButton({ live }: { live: RoadmapSummary[] }) {
  const { countDone } = useProgress();
  const target =
    live.find((s) => countDone(s.itemIds) < s.itemIds.length) ?? live[0];

  return (
    <Button asChild size="lg" className="mt-5 h-10 px-4 text-sm">
      <Link href={`/roadmaps/${target.slug}`}>
        Continue learning
        <ArrowRight data-icon="inline-end" />
      </Link>
    </Button>
  );
}
