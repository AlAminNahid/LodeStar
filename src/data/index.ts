import type { Roadmap } from "@/types/roadmap";
import { comingSoon } from "./coming-soon";
import { dsa } from "./dsa";
import { frontend } from "./frontend";
import { fundamentals } from "./fundamentals";
import { systemDesign } from "./system-design";

export const roadmaps: Roadmap[] = [fundamentals, dsa, systemDesign, frontend, ...comingSoon];

export function getRoadmap(slug: string): Roadmap | undefined {
  return roadmaps.find((r) => r.slug === slug);
}
