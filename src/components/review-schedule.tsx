"use client";

import { useEffect, useState } from "react";

type ReviewEntry = { offsetDays: number; label: string };

const SCHEDULE: ReviewEntry[] = [
  { offsetDays: 1, label: "Tomorrow" },
  { offsetDays: 4, label: "In 4 days" },
  { offsetDays: 8, label: "In a week" },
  { offsetDays: 15, label: "In 2 weeks" },
  { offsetDays: 30, label: "In a month" },
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function ReviewSchedule({ topicSlug }: { topicSlug: string }) {
  const storageKey = `first-read:${topicSlug}`;
  const [firstReadAt, setFirstReadAt] = useState<Date | null | undefined>(
    undefined
  );

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    setFirstReadAt(stored ? new Date(stored) : null);
  }, [storageKey]);

  const handleMark = () => {
    const now = new Date();
    window.localStorage.setItem(storageKey, now.toISOString());
    setFirstReadAt(now);
  };

  const handleReset = () => {
    window.localStorage.removeItem(storageKey);
    setFirstReadAt(null);
  };

  if (firstReadAt === undefined) {
    return <Skeleton />;
  }

  if (firstReadAt === null) {
    return (
      <aside className="not-prose mt-12 rounded-xl border border-[var(--border)] bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)] p-5">
        <div className="text-xs uppercase tracking-widest text-[var(--muted)] font-semibold">
          Spaced repetition
        </div>
        <p className="mt-2 text-sm leading-relaxed">
          Retention wins by repeated retrieval, not by one focused read.
          Plan to revisit this topic on a schedule for long-term memory.
        </p>
        <button
          onClick={handleMark}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] text-white px-4 py-2 text-sm font-medium hover:opacity-90 transition"
        >
          Mark as first-read today
        </button>
        <div className="mt-3 text-xs text-[var(--muted)]">
          Stored locally in your browser. I&apos;ll compute exactly when to return.
        </div>
      </aside>
    );
  }

  const today = startOfDay(new Date());
  const firstRead = startOfDay(firstReadAt);

  return (
    <aside className="not-prose mt-12 rounded-xl border border-[var(--accent)]/30 bg-[color-mix(in_oklab,var(--accent)_4%,transparent)] p-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
            Review schedule
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">
            First read on{" "}
            <time className="font-mono text-[var(--foreground)]">
              {firstRead.toISOString().slice(0, 10)}
            </time>
            . Review on these dates.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-[var(--muted)] hover:text-[var(--accent)] underline-offset-2 hover:underline"
        >
          Reset
        </button>
      </div>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {SCHEDULE.map((entry) => {
          const reviewDate = new Date(
            firstRead.getTime() + entry.offsetDays * MS_PER_DAY
          );
          const daysFromToday = Math.round(
            (reviewDate.getTime() - today.getTime()) / MS_PER_DAY
          );
          const status = daysFromToday < 0
            ? "past"
            : daysFromToday === 0
              ? "today"
              : "upcoming";

          return (
            <li
              key={entry.offsetDays}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm transition ${
                status === "today"
                  ? "border-[var(--accent)] bg-[var(--accent)]/10 font-semibold"
                  : status === "past"
                    ? "border-[var(--border)] opacity-60 line-through"
                    : "border-[var(--border)]"
              }`}
            >
              <span>{entry.label}</span>
              <span className="font-mono text-xs text-[var(--muted)]">
                {reviewDate.toISOString().slice(0, 10)}
                {status === "today" && (
                  <span className="ml-2 text-[var(--accent)]">today</span>
                )}
                {status === "past" && (
                  <span className="ml-2">
                    {daysFromToday === -1 ? "yesterday" : `${-daysFromToday}d ago`}
                  </span>
                )}
                {status === "upcoming" && (
                  <span className="ml-2">in {daysFromToday}d</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function Skeleton() {
  return (
    <aside className="not-prose mt-12 rounded-xl border border-[var(--border)] p-5 opacity-60">
      <div className="h-4 w-40 rounded bg-[var(--border)]" />
      <div className="mt-3 h-3 w-full rounded bg-[var(--border)]" />
      <div className="mt-2 h-3 w-2/3 rounded bg-[var(--border)]" />
    </aside>
  );
}

function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}
