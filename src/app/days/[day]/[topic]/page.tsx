import Link from "next/link";
import { notFound } from "next/navigation";
import { readMarkdown, listDays } from "@/lib/content";
import { Markdown } from "@/components/markdown";
import { ReviewSchedule } from "@/components/review-schedule";

export async function generateStaticParams() {
  const days = await listDays();
  return days.flatMap((d) =>
    d.topics.map((t) => ({ day: d.slug, topic: t.slug }))
  );
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ day: string; topic: string }>;
}) {
  const { day, topic } = await params;
  const source = await readMarkdown(day, topic);
  if (!source) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <TopicBreadcrumb day={day} />

      <article className="prose prose-zinc dark:prose-invert max-w-none prose-headings:scroll-mt-20">
        <Markdown>{source}</Markdown>
      </article>

      <ReviewSchedule topicSlug={`${day}/${topic}`} />

      <nav className="mt-16 border-t border-[var(--border)] pt-6 flex justify-between text-sm">
        <Link
          href={`/days/${day}`}
          className="text-[var(--muted)] hover:text-[var(--accent)] transition"
        >
          ← Back to {day.replace("-", " ")}
        </Link>
        <Link
          href="/"
          className="text-[var(--muted)] hover:text-[var(--accent)] transition"
        >
          All days
        </Link>
      </nav>
    </div>
  );
}

function TopicBreadcrumb({ day }: { day: string }) {
  return (
    <nav className="text-sm mb-8 text-[var(--muted)]">
      <Link href="/" className="hover:text-[var(--accent)] transition">
        Days
      </Link>{" "}
      /{" "}
      <Link
        href={`/days/${day}`}
        className="hover:text-[var(--accent)] transition"
      >
        {day}
      </Link>
    </nav>
  );
}
