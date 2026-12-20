import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");
const SLUG = /^[a-z0-9-]+$/;

export interface Note {
  title: string;
  reviewed: string;
  reviewEveryMonths: number;
  body: string;
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

function noteFile(roadmap: string, group: string, topic: string) {
  if (![roadmap, group, topic].every((s) => SLUG.test(s))) return null;
  return path.join(CONTENT_ROOT, roadmap, group, `${topic}.md`);
}

export function getNote(
  roadmap: string,
  group: string,
  topic: string,
): Note | null {
  const file = noteFile(roadmap, group, topic);
  if (!file || !fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    title: String(data.title ?? topic),
    reviewed: toIsoDate(data.reviewed),
    reviewEveryMonths: Number(data.reviewEveryMonths ?? 12),
    body: content,
  };
}

export interface NoteRef {
  roadmap: string;
  group: string;
  topic: string;
}

export function listNotes(): NoteRef[] {
  const refs: NoteRef[] = [];
  if (!fs.existsSync(CONTENT_ROOT)) return refs;
  for (const roadmap of fs.readdirSync(CONTENT_ROOT)) {
    const roadmapDir = path.join(CONTENT_ROOT, roadmap);
    if (!fs.statSync(roadmapDir).isDirectory()) continue;
    for (const group of fs.readdirSync(roadmapDir)) {
      const groupDir = path.join(roadmapDir, group);
      if (!fs.statSync(groupDir).isDirectory()) continue;
      for (const file of fs.readdirSync(groupDir)) {
        if (file.endsWith(".md")) {
          refs.push({ roadmap, group, topic: file.replace(/\.md$/, "") });
        }
      }
    }
  }
  return refs;
}

export function noteKeys(roadmap: string): string[] {
  return listNotes()
    .filter((n) => n.roadmap === roadmap)
    .map((n) => `${n.group}/${n.topic}`);
}
