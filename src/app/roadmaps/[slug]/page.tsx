import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoadmapPlaceholder } from "@/components/roadmap/roadmap-placeholder";
import { RoadmapView } from "@/components/roadmap/roadmap-view";
import { getRoadmap, roadmaps } from "@/data";

export const instant = false;

export function generateStaticParams() {
  return roadmaps.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  return { title: roadmap ? `${roadmap.title} · Lodestar` : "Lodestar" };
}

export default async function RoadmapPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const roadmap = getRoadmap(slug);
  if (!roadmap) notFound();

  const buildable =
    roadmap.status === "live" &&
    (roadmap.sections ?? []).every((s) => s.kind === "topics");

  return buildable ? (
    <RoadmapView roadmap={roadmap} />
  ) : (
    <RoadmapPlaceholder roadmap={roadmap} />
  );
}
