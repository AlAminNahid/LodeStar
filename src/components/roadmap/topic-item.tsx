import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { Topic } from "@/types/roadmap";

export function TopicItem({
  id,
  topic,
  done,
  ready,
  onToggle,
}: {
  id: string;
  topic: Topic;
  done: boolean;
  ready: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer gap-3 border-b px-4 py-3 last:border-b-0 hover:bg-muted/60 sm:px-5"
    >
      <Checkbox
        id={id}
        checked={ready && done}
        onCheckedChange={onToggle}
        className={cn(
          "mt-0.5 size-5 rounded-md transition-opacity [&_svg]:size-3.5",
          !ready && "opacity-0",
        )}
      />
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block text-[15px]",
            ready && done && "text-muted-foreground line-through",
          )}
        >
          {topic.title}
        </span>
        {topic.subtopics && (
          <span className="mt-2 flex flex-wrap gap-1.5">
            {topic.subtopics.map((s) => (
              <span
                key={s}
                className="rounded-full border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {s}
              </span>
            ))}
          </span>
        )}
      </span>
    </label>
  );
}
