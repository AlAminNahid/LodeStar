"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProgress } from "@/hooks/use-progress";
import { getItemIds, itemKey, percent } from "@/lib/roadmap";
import { cn } from "@/lib/utils";
import type { Group, Roadmap, Section, Topic } from "@/types/roadmap";
import { Breadcrumb } from "./breadcrumb";
import { ProgressRing } from "./progress-ring";
import { TopicGroup } from "./topic-group";
import { TopicItem } from "./topic-item";

type TopicSection = Extract<Section, { kind: "topics" }>;

const isTopicSection = (s: Section): s is TopicSection => s.kind === "topics";

function matches(group: Group<Topic>, topic: Topic, query: string) {
  if (!query) return true;
  const haystack = [group.title, topic.title, ...(topic.subtopics ?? [])]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function RoadmapView({ roadmap }: { roadmap: Roadmap }) {
  const { ready, isDone, countDone, toggle } = useProgress();
  const [query, setQuery] = useState("");
  const [hideDone, setHideDone] = useState(false);
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  const sections = useMemo(
    () => (roadmap.sections ?? []).filter(isTopicSection),
    [roadmap],
  );
  const allIds = useMemo(() => getItemIds(roadmap), [roadmap]);
  const doneCount = countDone(allIds);
  const pct = percent(doneCount, allIds.length);
  const q = query.trim().toLowerCase();

  const groupKey = (section: Section, group: Group<Topic>) =>
    `${section.id}:${group.id}`;

  const setAll = (isOpen: boolean) => {
    const next: Record<string, boolean> = {};
    for (const s of sections) {
      for (const g of s.groups) next[groupKey(s, g)] = isOpen;
    }
    setOpened(next);
  };

  const blocks = sections.flatMap((section) =>
    section.groups.map((group, i) => {
      const ids = group.items.map((t) =>
        itemKey(roadmap.slug, section.id, group.id, t.id),
      );
      const visible = group.items.filter(
        (t, idx) =>
          matches(group, t, q) && !(hideDone && ready && isDone(ids[idx])),
      );
      if (visible.length === 0) return null;

      const key = groupKey(section, group);
      return (
        <TopicGroup
          key={key}
          index={i + 1}
          title={group.title}
          note={group.note}
          done={countDone(ids)}
          total={ids.length}
          ready={ready}
          open={q ? true : !!opened[key]}
          onToggleOpen={() => setOpened((o) => ({ ...o, [key]: !o[key] }))}
        >
          {visible.map((topic) => {
            const id = itemKey(roadmap.slug, section.id, group.id, topic.id);
            return (
              <TopicItem
                key={id}
                id={id}
                topic={topic}
                done={isDone(id)}
                ready={ready}
                onToggle={() => toggle(id)}
              />
            );
          })}
        </TopicGroup>
      );
    }),
  );

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Breadcrumb title={roadmap.title} />
          <h1 className="text-3xl font-semibold leading-tight tracking-tight">
            {roadmap.title}
          </h1>
          <p className="mt-1.5 max-w-xl text-muted-foreground">
            {roadmap.description}
          </p>
        </div>
        <div className="flex items-center gap-3.5">
          <ProgressRing
            value={ready ? pct : 0}
            className={cn("transition-opacity", !ready && "opacity-0")}
          />
          <div className={cn("transition-opacity", !ready && "opacity-0")}>
            <b className="block text-xl font-semibold leading-tight tabular-nums">
              {pct}%
            </b>
            <span className="text-xs text-muted-foreground">
              {doneCount} of {allIds.length} done
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics"
            aria-label="Filter topics"
            className="h-9 pl-9"
          />
        </div>
        <div className="ml-auto flex flex-wrap gap-2">
          <Button
            variant={hideDone ? "default" : "outline"}
            aria-pressed={hideDone}
            onClick={() => setHideDone((v) => !v)}
          >
            Hide completed
          </Button>
          <Button variant="outline" onClick={() => setAll(true)}>
            Expand all
          </Button>
          <Button variant="outline" onClick={() => setAll(false)}>
            Collapse all
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {blocks}
        {!blocks.some(Boolean) && (
          <p className="py-12 text-center text-muted-foreground">
            {hideDone && !q
              ? "Everything here is done. Nice work."
              : "Nothing matches. Try a different search."}
          </p>
        )}
      </div>
    </div>
  );
}
