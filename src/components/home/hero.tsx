import { ContinueButton } from "./continue-button";
import type { RoadmapSummary } from "@/lib/roadmap";

export function Hero({ live }: { live: RoadmapSummary[] }) {
  return (
    <section className="grid items-center gap-6 rounded-2xl border bg-card p-6 text-card-foreground sm:p-9 md:grid-cols-[1fr_auto]">
      <div>
        <h1 className="mb-2.5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Know exactly what to study next.
        </h1>
        <p className="max-w-xl text-base text-muted-foreground">
          Trailnotes gives you a clear roadmap of every topic, in the right
          order, with short, easy notes that explain each concept. Learn, check
          it off and track your progress, all in one place.
        </p>
        <ContinueButton live={live} />
      </div>
      <svg
        className="hidden size-36 text-primary md:block"
        viewBox="0 0 72 72"
        aria-hidden="true"
      >
        <path
          d="M16 8H45L58 21V64H16Z M45 8V21H58"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M27 50C27 39 47 43 47 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="27" cy="50" r="4" fill="currentColor" />
        <circle cx="47" cy="32" r="4" fill="currentColor" />
      </svg>
    </section>
  );
}
