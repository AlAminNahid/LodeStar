import type { Roadmap, RoadmapIcon } from "@/types/roadmap";

export function itemKey(
  roadmap: string,
  section: string,
  group: string,
  item: string,
) {
  return `${roadmap}:${section}:${group}:${item}`;
}

export function getItemIds(roadmap: Roadmap, kind?: "topics" | "problems") {
  const ids: string[] = [];
  for (const section of roadmap.sections ?? []) {
    if (kind && section.kind !== kind) continue;
    for (const group of section.groups) {
      for (const item of group.items) {
        ids.push(itemKey(roadmap.slug, section.id, group.id, item.id));
      }
    }
  }
  return ids;
}

export interface RoadmapSummary {
  slug: string;
  title: string;
  description: string;
  icon: RoadmapIcon;
  status: Roadmap["status"];
  itemIds: string[];
  problemIds: string[];
}

export function summarise(roadmap: Roadmap): RoadmapSummary {
  return {
    slug: roadmap.slug,
    title: roadmap.title,
    description: roadmap.description,
    icon: roadmap.icon,
    status: roadmap.status,
    itemIds: getItemIds(roadmap),
    problemIds: getItemIds(roadmap, "problems"),
  };
}

export function percent(done: number, total: number) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}
