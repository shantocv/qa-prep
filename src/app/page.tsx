import Link from "next/link";
import { listDays, type DayMeta, type DayStatus } from "@/lib/content";
import { SetupGuide } from "@/components/setup-guide";

export default async function Home() {
  const days = await listDays();
  const counts = tallyStatuses(days);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Hero counts={counts} total={days.length} />

      <SetupGuide />

      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs uppercase tracking-widest text-[var(--muted)] font-semibold">
            21-day roadmap
          </h2>
          <StatusLegend />
        </div>

        {/* Week 1 */}
        <WeekHeader
          week={1}
          title="Testing Foundations & SQL"
          color="text-[var(--accent)]"
        />
        <div className="grid gap-3 mb-8">
          {days.filter((d) => d.number >= 1 && d.number <= 7).map((day) => (
            <DayCard key={day.slug} day={day} />
          ))}
        </div>

        {/* Week 2 */}
        <WeekHeader
          week={2}
          title="SQL Advanced & Automation Begins"
          color="text-violet-500"
        />
        <div className="grid gap-3 mb-8">
          {days.filter((d) => d.number >= 8 && d.number <= 14).map((day) => (
            <DayCard key={day.slug} day={day} />
          ))}
        </div>

        {/* Week 3 */}
        <WeekHeader
          week={3}
          title="Playwright, API, Performance & Interview"
          color="text-emerald-500"
        />
        <div className="grid gap-3">
          {days.filter((d) => d.number >= 15 && d.number <= 21).map((day) => (
            <DayCard key={day.slug} day={day} />
          ))}
        </div>
      </section>
    </div>
  );
}

function tallyStatuses(days: DayMeta[]) {
  return days.reduce(
    (acc, d) => {
      acc[d.status] += 1;
      return acc;
    },
    { planned: 0, "in-progress": 0, done: 0 } as Record<DayStatus, number>
  );
}

function Hero({
  counts,
  total,
}: {
  counts: Record<DayStatus, number>;
  total: number;
}) {
  const completed = counts.done + counts["in-progress"];
  const pct = total > 0 ? Math.round((counts.done / total) * 100) : 0;

  return (
    <section className="pt-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
        In progress - {completed} of {total} days started - {counts.done} done
      </div>

      <h1 className="mt-6 text-4xl sm:text-5xl font-bold tracking-tight">
        Software Test Engineer<br />
        Interview Prep — 21 Days
      </h1>
      <p className="mt-4 text-lg text-[var(--muted)] max-w-2xl leading-relaxed">
        From testing fundamentals to Selenium, Playwright, SQL, API testing,
        JMeter, and beyond. Everything you need to ace your QA interview,
        explained in plain language with real examples.
      </p>

      <div className="mt-8">
        <div className="flex items-center justify-between text-xs text-[var(--muted)] mb-1.5">
          <span>Progress</span>
          <span className="font-mono">{pct}%</span>
        </div>
        <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Quick stats */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Manual Testing" days="Days 1-6" />
        <StatCard label="SQL / MySQL" days="Days 7-9" />
        <StatCard label="Selenium + Playwright" days="Days 10-16" />
        <StatCard label="API + JMeter + CI/CD" days="Days 17-21" />
      </div>
    </section>
  );
}

function StatCard({ label, days }: { label: string; days: string }) {
  return (
    <div className="rounded-lg border border-[var(--border)] px-3 py-2.5">
      <div className="text-xs text-[var(--muted)]">{days}</div>
      <div className="text-sm font-medium mt-0.5">{label}</div>
    </div>
  );
}

function WeekHeader({
  week,
  title,
  color,
}: {
  week: number;
  title: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-3 mt-2">
      <span
        className={`text-xs font-bold uppercase tracking-widest ${color}`}
      >
        Week {week}
      </span>
      <span className="text-xs text-[var(--muted)]">{title}</span>
      <div className="flex-1 border-t border-[var(--border)]" />
    </div>
  );
}

function StatusLegend() {
  return (
    <div className="flex items-center gap-3 text-[11px] text-[var(--muted)]">
      <LegendDot status="done" label="Done" />
      <LegendDot status="in-progress" label="Active" />
      <LegendDot status="planned" label="Planned" />
    </div>
  );
}

function LegendDot({ status, label }: { status: DayStatus; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${statusDotColor(status)}`} />
      <span>{label}</span>
    </div>
  );
}

function statusDotColor(status: DayStatus) {
  switch (status) {
    case "done":
      return "bg-emerald-500";
    case "in-progress":
      return "bg-[var(--accent)]";
    case "planned":
      return "bg-[var(--border)]";
  }
}

function DayCard({ day }: { day: DayMeta }) {
  const isActive = day.status === "in-progress";
  const isDone = day.status === "done";

  return (
    <article
      className={`group rounded-xl border transition overflow-hidden ${
        isActive
          ? "border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_5%,var(--background))] shadow-sm"
          : isDone
            ? "border-[var(--border)] bg-[var(--background)] hover:border-emerald-500/60"
            : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent)]"
      }`}
    >
      <Link href={`/days/${day.slug}`} className="block p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-[var(--accent)] uppercase tracking-widest">
                Day {String(day.number).padStart(2, "0")}
              </span>
              <StatusChip status={day.status} />
            </div>
            <h3 className="mt-1 text-lg font-semibold tracking-tight group-hover:text-[var(--accent)] transition">
              {day.title.replace(/^Day \d+ — /, "")}
            </h3>
          </div>
          {day.topics.length > 0 && (
            <span className="text-[var(--muted)] text-sm shrink-0 font-mono">
              {day.topics.length} topic{day.topics.length === 1 ? "" : "s"}
            </span>
          )}
        </div>
      </Link>

      {day.topics.length > 0 && (
        <div className="border-t border-[var(--border)] bg-black/[0.02] dark:bg-white/[0.02]">
          <ul className="divide-y divide-[var(--border)]">
            {day.topics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={`/days/${day.slug}/${topic.slug}`}
                  className="flex items-center justify-between gap-3 px-5 py-2.5 text-sm hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-medium truncate">{topic.title}</span>
                    {topic.isMain && (
                      <span className="text-[9px] uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded px-1.5 py-0.5 shrink-0">
                        Must-know
                      </span>
                    )}
                    {topic.type === "reference" && (
                      <span className="text-[9px] uppercase tracking-wider font-semibold text-[var(--muted)] border border-[var(--border)] rounded px-1.5 py-0.5 shrink-0">
                        Deep-dive
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function StatusChip({ status }: { status: DayStatus }) {
  const styles: Record<DayStatus, string> = {
    done: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    "in-progress":
      "bg-[var(--accent)]/15 text-[var(--accent)] border-[var(--accent)]/40",
    planned: "bg-[var(--muted)]/10 text-[var(--muted)] border-[var(--border)]",
  };
  const labels: Record<DayStatus, string> = {
    done: "Done",
    "in-progress": "Active",
    planned: "Planned",
  };
  return (
    <span
      className={`text-[10px] uppercase tracking-wider font-semibold border rounded-full px-2 py-0.5 ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
