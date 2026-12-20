import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RoadmapIconView } from "@/components/layout/roadmap-icon";
import { Badge } from "@/components/ui/badge";
import { getRoadmap, roadmaps } from "@/data";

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

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>{" "}
          / {roadmap.title}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          {roadmap.title}
        </h1>
        <p className="mt-1.5 max-w-xl text-muted-foreground">
          {roadmap.description}
        </p>
      </div>

      <div className="rounded-2xl border-2 border-dashed p-10 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
          <RoadmapIconView name={roadmap.icon} className="size-6" />
        </span>
        <h2 className="mt-3 text-lg font-semibold">
          This roadmap page isn&apos;t built yet
        </h2>
        <p className="text-muted-foreground">
          {roadmap.status === "soon"
            ? "Planned first topics"
            : "The topics and problems will appear here."}
        </p>
        {roadmap.planned && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {roadmap.planned.map((p) => (
              <Badge key={p} variant="secondary">
                {p}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
