import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = path.join(process.cwd(), "content");
const strict = process.argv.includes("--strict");
const SOON_DAYS = 30;
const today = new Date();

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith(".md") && entry.name !== "README.md")
      yield full;
  }
}

const overdue = [];
const soon = [];
let total = 0;

if (fs.existsSync(root)) {
  for (const file of walk(root)) {
    total++;
    const { data } = matter(fs.readFileSync(file, "utf8"));
    const rel = path.relative(process.cwd(), file);
    const reviewed = new Date(data.reviewed);
    if (Number.isNaN(reviewed.getTime())) {
      overdue.push(`${rel}  (missing or invalid "reviewed" date)`);
      continue;
    }
    const due = new Date(reviewed);
    due.setMonth(due.getMonth() + Number(data.reviewEveryMonths ?? 12));
    const days = Math.round((due - today) / 86_400_000);
    const iso = due.toISOString().slice(0, 10);
    if (days < 0) overdue.push(`${rel}  (was due ${iso}, ${-days} days ago)`);
    else if (days <= SOON_DAYS)
      soon.push(`${rel}  (due ${iso}, in ${days} days)`);
  }
}

console.log(`${total} note(s) checked.`);
if (overdue.length)
  console.log(`\nOverdue for review:\n  ${overdue.join("\n  ")}`);
if (soon.length)
  console.log(`\nDue within ${SOON_DAYS} days:\n  ${soon.join("\n  ")}`);
if (!overdue.length && !soon.length) console.log("All notes are up to date.");
if (strict && overdue.length) process.exit(1);
