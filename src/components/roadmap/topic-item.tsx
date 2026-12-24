import { BookOpen, CircleCheck } from "lucide-react";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { Topic } from "@/types/roadmap";

export function TopicItem({
  id,
  topic,
  done,
  ready,
  noteHref,
  onToggle,
}: {
  id: string;
  topic: Topic;
  done: boolean;
  ready: boolean;
  noteHref?: string;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "relative flex gap-3 border-b px-4 py-3 last:border-b-0 sm:px-5",
        noteHref && "hover:bg-muted/60",
      )}
    >
      <Checkbox
        id={id}
        checked={ready && done}
        onCheckedChange={onToggle}
        aria-label={`Mark "${topic.title}" as done`}
        className={cn(
          "z-10 mt-0.5 size-5 cursor-pointer rounded-md transition-opacity [&_svg]:size-3.5",
          !ready && "opacity-0",
        )}
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px]">
          {noteHref ? (
            // The ::after overlay makes the whole row open the note.
            <Link href={noteHref} className="after:absolute after:inset-0">
              {topic.title}
            </Link>
          ) : (
            topic.title
          )}
          {ready && done && (
            <CircleCheck
              className="ml-2 inline size-4 align-text-bottom text-primary"
              aria-hidden="true"
            />
          )}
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
      {noteHref && (
        <span
          aria-hidden="true"
          className="inline-flex h-fit shrink-0 items-center gap-1.5 px-2 py-1 text-[13px] text-primary dark:text-accent-foreground"
        >
          <BookOpen className="size-3.5" />
          Notes
        </span>
      )}
    </div>
  );
}
