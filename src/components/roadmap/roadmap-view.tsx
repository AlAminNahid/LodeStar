"use client";

import { Search } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useOpenGroups } from "@/hooks/use-open-groups";
import { useProgress } from "@/hooks/use-progress";
import { getItemIds, itemKey, percent } from "@/lib/roadmap";
import { cn } from "@/lib/utils";
import type { Difficulty, Roadmap } from "@/types/roadmap";
import { Breadcrumb } from "./breadcrumb";
import { ProblemItem } from "./problem-item";
import { ProgressRing } from "./progress-ring";
import { TopicGroup } from "./topic-group";
import { TopicItem } from "./topic-item";

const DIFFICULTIES: ("All" | Difficulty)[] = ["All", "Easy", "Medium", "Hard"];

interface Entry {
  id: string;
  text: string;
  difficulty?: Difficulty;
  node: ReactNode;
}

export function RoadmapView({
  roadmap,
  notes = [],
}: {
  roadmap: Roadmap;
  notes?: string[];
}) {
  const { ready, isDone, countDone, toggle } = useProgress();
  const sections = roadmap.sections ?? [];

  const [activeId, setActiveId] = useState(sections[0]?.id);
  const [query, setQuery] = useState("");
  const [hideDone, setHideDone] = useState(false);
  const [difficulty, setDifficulty] = useState<"All" | Difficulty>("All");

  const [opened, updateOpened] = useOpenGroups(roadmap.slug);

  const section = sections.find((s) => s.id === activeId) ?? sections[0];
  const allIds = useMemo(() => getItemIds(roadmap), [roadmap]);
  const doneCount = countDone(allIds);
  const pct = percent(doneCount, allIds.length);
  const q = query.trim().toLowerCase();

  if (!section) return null;

  const groups =
    section.kind === "topics"
      ? section.groups.map((group) => ({
          group,
          entries: group.items.map<Entry>((topic) => {
            const id = itemKey(roadmap.slug, section.id, group.id, topic.id);
            return {
              id,
              text: [group.title, topic.title, ...(topic.subtopics ?? [])]
                .join(" ")
                .toLowerCase(),
              node: (
                <TopicItem
                  key={id}
                  id={id}
                  topic={topic}
                  done={isDone(id)}
                  ready={ready}
                  noteHref={
                    notes.includes(`${group.id}/${topic.id}`)
                      ? `/roadmaps/${roadmap.slug}/${group.id}/${topic.id}`
                      : undefined
                  }
                  onToggle={() => toggle(id)}
                />
              ),
            };
          }),
        }))
      : section.groups.map((group) => ({
          group,
          entries: group.items.map<Entry>((problem) => {
            const id = itemKey(roadmap.slug, section.id, group.id, problem.id);
            return {
              id,
              difficulty: problem.difficulty,
              text: [
                group.title,
                problem.title,
                problem.number,
                problem.leetcodeId,
              ]
                .join(" ")
                .toLowerCase(),
              node: (
                <ProblemItem
                  key={id}
                  id={id}
                  problem={problem}
                  done={isDone(id)}
                  ready={ready}
                  onToggle={() => toggle(id)}
                />
              ),
            };
          }),
        }));

  const setAll = (isOpen: boolean) => {
    const next: Record<string, boolean> = {};
    for (const { group } of groups) next[`${section.id}:${group.id}`] = isOpen;
    updateOpened((o) => ({ ...o, ...next }));
  };

  const blocks = groups.map(({ group, entries }, i) => {
    const visible = entries.filter(
      (e) =>
        (!q || e.text.includes(q)) &&
        (difficulty === "All" || e.difficulty === difficulty) &&
        !(hideDone && ready && isDone(e.id)),
    );
    if (visible.length === 0) return null;

    const key = `${section.id}:${group.id}`;
    return (
      <TopicGroup
        key={key}
        index={i + 1}
        title={group.title}
        note={group.note}
        done={countDone(entries.map((e) => e.id))}
        total={entries.length}
        ready={ready}
        open={q ? true : !!opened[key]}
        onToggleOpen={() => updateOpened((o) => ({ ...o, [key]: !o[key] }))}
      >
        {visible.map((e) => e.node)}
      </TopicGroup>
    );
  });

  const sectionCounts = (id: string) => {
    const s = sections.find((x) => x.id === id);
    if (!s) return "";
    const ids = s.groups.flatMap((g) =>
      g.items.map((it) => itemKey(roadmap.slug, s.id, g.id, it.id)),
    );
    return ready ? `${countDone(ids)}/${ids.length}` : `${ids.length}`;
  };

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

      {sections.length > 1 && (
        <div
          role="tablist"
          aria-label={`${roadmap.title} sections`}
          className="-mb-1 flex gap-1 overflow-x-auto shadow-[inset_0_-1px_0_var(--border)]"
        >
          {sections.map((s) => {
            const selected = s.id === section.id;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(s.id)}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3.5 py-2.5 text-sm text-muted-foreground hover:text-foreground",
                  selected &&
                    "border-primary font-medium text-foreground hover:text-foreground",
                )}
              >
                {s.name}
                <span className="text-xs tabular-nums text-muted-foreground">
                  {sectionCounts(s.id)}
                </span>
              </button>
            );
          })}
        </div>
      )}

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
            placeholder={
              section.kind === "problems" ? "Filter problems" : "Filter topics"
            }
            aria-label={
              section.kind === "problems" ? "Filter problems" : "Filter topics"
            }
            className="h-9 pl-9"
          />
        </div>
        {section.kind === "problems" && (
          <div className="flex gap-1.5" role="group" aria-label="Difficulty">
            {DIFFICULTIES.map((d) => (
              <Button
                key={d}
                size="sm"
                variant={difficulty === d ? "default" : "outline"}
                aria-pressed={difficulty === d}
                onClick={() => setDifficulty(d)}
              >
                {d}
              </Button>
            ))}
          </div>
        )}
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
            {hideDone && !q && difficulty === "All"
              ? "Everything here is done. Nice work."
              : "Nothing matches. Try a different search or filter."}
          </p>
        )}
      </div>
    </div>
  );
}
