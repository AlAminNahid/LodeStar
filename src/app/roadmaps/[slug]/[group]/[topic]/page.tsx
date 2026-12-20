import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Button } from "@/components/ui/button";
import { NoteDoneButton } from "@/components/roadmap/note-done-button";
import { getRoadmap } from "@/data";
import { getNote, listNotes } from "@/lib/content";
import { itemKey } from "@/lib/roadmap";

export const instant = false;

type Params = Promise<{ slug: string; group: string; topic: string }>;

export function generateStaticParams() {
  return listNotes().map((n) => ({
    slug: n.roadmap,
    group: n.group,
    topic: n.topic,
  }));
}

function findTopic(slug: string, groupId: string, topicId: string) {
  const roadmap = getRoadmap(slug);
  for (const section of roadmap?.sections ?? []) {
    if (section.kind !== "topics") continue;
    const group = section.groups.find((g) => g.id === groupId);
    const topic = group?.items.find((t) => t.id === topicId);
    if (roadmap && group && topic) return { roadmap, section, group, topic };
  }
  return null;
}

function formatMonth(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      });
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug, group, topic } = await params;
  const note = getNote(slug, group, topic);
  return { title: note?.title ?? "Not found" };
}

export default async function NotePage({ params }: { params: Params }) {
  const { slug, group, topic } = await params;
  const found = findTopic(slug, group, topic);
  const note = getNote(slug, group, topic);
  if (!found || !note) notFound();

  const id = itemKey(slug, found.section.id, found.group.id, found.topic.id);

  return (
    <article className="mx-auto flex max-w-5xl flex-col gap-6">
      <Button asChild variant="outline" className="self-start">
        <Link href={`/roadmaps/${slug}`}>
          <ArrowLeft data-icon="inline-start" />
          Back to {found.roadmap.title}
        </Link>
      </Button>

      <div>
        <p className="mb-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>{" "}
          /{" "}
          <Link href={`/roadmaps/${slug}`} className="hover:text-foreground">
            {found.roadmap.title}
          </Link>{" "}
          / {found.group.title}
        </p>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight">
          {note.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last reviewed {formatMonth(note.reviewed)}
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:text-primary prose-code:before:content-none prose-code:after:content-none prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-normal [&_pre_code]:rounded-none [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_p]:text-justify [&_p]:hyphens-auto [&_li]:text-justify [&_li]:hyphens-auto">
        <Markdown remarkPlugins={[remarkGfm]}>{note.body}</Markdown>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t pt-5">
        <NoteDoneButton id={id} />
        <Link
          href={`/roadmaps/${slug}`}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Back to roadmap
        </Link>
      </div>
    </article>
  );
}
