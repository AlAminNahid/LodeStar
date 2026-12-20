"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/hooks/use-progress";
import { cn } from "@/lib/utils";

export function NoteDoneButton({ id }: { id: string }) {
  const { ready, isDone, toggle } = useProgress();
  const done = ready && isDone(id);

  return (
    <Button
      variant={done ? "default" : "outline"}
      aria-pressed={done}
      onClick={() => toggle(id)}
      className={cn("transition-opacity", !ready && "opacity-0")}
    >
      <Check data-icon="inline-start" />
      {done ? "Marked as done" : "Mark as done"}
    </Button>
  );
}
