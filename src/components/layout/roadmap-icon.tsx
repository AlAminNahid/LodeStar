import {
  AppWindow,
  BrainCircuit,
  Code,
  Database,
  Layers,
  Network,
  Server,
  type LucideIcon,
} from "lucide-react";
import type { RoadmapIcon } from "@/types/roadmap";

const icons: Record<RoadmapIcon, LucideIcon> = {
  code: Code,
  graph: Network,
  layers: Layers,
  window: AppWindow,
  server: Server,
  database: Database,
  ai: BrainCircuit,
};

export function RoadmapIconView({
  name,
  className,
}: {
  name: RoadmapIcon;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
