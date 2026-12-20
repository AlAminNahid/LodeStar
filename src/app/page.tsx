import { Hero } from "@/components/home/hero";
import { RoadmapCard } from "@/components/home/roadmap-card";
import { Stats } from "@/components/home/stats";
import { roadmaps } from "@/data";
import { summarise } from "@/lib/roadmap";

export default function HomePage() {
  const summaries = roadmaps.map(summarise);
  const live = summaries.filter((s) => s.status === "live");

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Hero live={live} />
        <Stats live={live} />
      </div>
      <section>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Roadmaps
        </h2>
        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {summaries.map((s) => (
            <RoadmapCard key={s.slug} roadmap={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
