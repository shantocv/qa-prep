import Link from "next/link";
import { notFound } from "next/navigation";
import { readDayIndex, listTopics, listDays } from "@/lib/content";
import { Markdown } from "@/components/markdown";

export async function generateStaticParams() {
  const days = await listDays();
  return days.map((d) => ({ day: d.slug }));
}

export default async function DayPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day } = await params;
  const source = await readDayIndex(day);
  if (!source) notFound();

  const topics = await listTopics(day);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <BackLink />

      <article className="prose prose-zinc dark:prose-invert max-w-none prose-headings:scroll-mt-20">
        <Markdown>{source}</Markdown>
      </article>

      {topics.length > 0 && (
        <section className="mt-12 border-t border-[var(--border)] pt-8 space-y-8">
          {(["core", "reference"] as const).map((kind) => {
            const items = topics.filter((t) => t.type === kind);
            if (items.length === 0) return null;
            return (
              <div key={kind}>
                <h2 className="text-xs uppercase tracking-widest text-[var(--muted)] font-semibold mb-4">
                  {kind === "core" ? "Topics covered" : "Deep-dive references (optional)"}
                </h2>
                <ul className="grid gap-2">
                  {items.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={`/days/${day}/${t.slug}`}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] px-4 py-3 transition"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-medium truncate">{t.title}</span>
                          {t.isMain && (
                            <span className="text-[9px] uppercase tracking-wider font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded px-1.5 py-0.5 shrink-0">
                              Must-know
                            </span>
                          )}
                        </span>
                        <span className="text-xs text-[var(--muted)] font-mono shrink-0 hidden sm:inline">
                          {t.slug}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition mb-8"
    >
      ← All days
    </Link>
  );
}
