import fs from "node:fs/promises";
import path from "node:path";

const DAYS_DIR = path.join(process.cwd(), "content", "days");

export type TopicType = "core" | "reference";

export type TopicMeta = {
  slug: string;
  title: string;
  type: TopicType;
  isMain: boolean;
};

export type DayStatus = "planned" | "in-progress" | "done";

export type DayMeta = {
  slug: string;
  number: number;
  title: string;
  status: DayStatus;
  topics: TopicMeta[];
};

async function readDayHeader(
  filePath: string,
  fallback: string
): Promise<{ title: string; status: DayStatus }> {
  let source: string;
  try {
    source = await fs.readFile(filePath, "utf8");
  } catch {
    return { title: fallback, status: "planned" };
  }

  const titleMatch = source.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : fallback;

  const statusMatch = source.match(/^\*\*Status:\*\*\s+(.+?)\s*$/mi);
  const raw = statusMatch ? statusMatch[1].trim().toLowerCase() : "planned";
  const status: DayStatus =
    raw.startsWith("done")
      ? "done"
      : raw.startsWith("in")
        ? "in-progress"
        : "planned";

  return { title, status };
}

export async function listDays(): Promise<DayMeta[]> {
  const entries = await fs.readdir(DAYS_DIR, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory() && /^day-\d+$/.test(e.name));

  const days = await Promise.all(
    dirs.map(async (dir) => {
      const number = parseInt(dir.name.replace("day-", ""), 10);
      const indexPath = path.join(DAYS_DIR, dir.name, "index.md");
      const { title, status } = await readDayHeader(indexPath, dir.name);
      const topics = await listTopics(dir.name);
      return { slug: dir.name, number, title, status, topics };
    })
  );

  return days.sort((a, b) => a.number - b.number);
}

export async function listTopics(daySlug: string): Promise<TopicMeta[]> {
  const dayPath = path.join(DAYS_DIR, daySlug);
  const files = await fs.readdir(dayPath);
  const markdown = files.filter((f) => f.endsWith(".md") && f !== "index.md");

  const topics = await Promise.all(
    markdown.map(async (f) => {
      const slug = f.replace(/\.md$/, "");
      const source = await fs.readFile(path.join(dayPath, f), "utf8");
      const titleMatch = source.match(/^#\s+(.+)$/m);
      const title = titleMatch ? titleMatch[1].trim() : slug;
      const typeMatch = source.match(/^\*\*Type:\*\*\s+(\w+)/mi);
      const type: TopicType =
        typeMatch?.[1].toLowerCase() === "reference" ? "reference" : "core";
      const mainMatch = source.match(/^\*\*Main:\*\*\s*(true|yes)/mi);
      const isMain = !!mainMatch;
      return { slug, title, type, isMain };
    })
  );

  return topics.sort((a, b) => {
    if (a.isMain !== b.isMain) return a.isMain ? -1 : 1;
    if (a.type !== b.type) return a.type === "core" ? -1 : 1;
    return a.slug.localeCompare(b.slug);
  });
}

export async function readMarkdown(
  daySlug: string,
  topicSlug: string
): Promise<string | null> {
  const filePath = path.join(DAYS_DIR, daySlug, `${topicSlug}.md`);
  try {
    return await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

export async function readDayIndex(daySlug: string): Promise<string | null> {
  const filePath = path.join(DAYS_DIR, daySlug, "index.md");
  try {
    return await fs.readFile(filePath, "utf8");
  } catch {
    return null;
  }
}
