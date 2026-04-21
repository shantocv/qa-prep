"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function RecallCard({ content }: { content: string }) {
  const { question, answer } = parse(content);
  const [revealed, setRevealed] = useState(false);

  return (
    <aside className="not-prose my-6 rounded-xl border border-[var(--accent)]/30 bg-[color-mix(in_oklab,var(--accent)_5%,transparent)] overflow-hidden">
      <div className="flex items-start gap-4 p-5">
        <div className="shrink-0 text-xs uppercase tracking-widest text-[var(--accent)] font-semibold mt-0.5 whitespace-nowrap">
          Test yourself
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium leading-relaxed">{question}</div>

          {revealed ? (
            <div className="mt-4 pt-4 border-t border-[var(--accent)]/20">
              <div className="text-[11px] uppercase tracking-wider text-[var(--muted)] font-semibold mb-2">
                Answer
              </div>
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setRevealed(true)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Reveal answer →
              <span className="text-[var(--muted)] text-xs font-normal">
                (try recalling first)
              </span>
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

function parse(raw: string): { question: string; answer: string } {
  const trimmed = raw.trim();
  const firstNewline = trimmed.indexOf("\n");

  if (firstNewline === -1) {
    return { question: stripPrefix(trimmed, "Q:"), answer: "" };
  }

  const firstLine = trimmed.slice(0, firstNewline);
  const rest = trimmed.slice(firstNewline + 1);

  return {
    question: stripPrefix(firstLine, "Q:"),
    answer: stripPrefix(rest.trim(), "A:"),
  };
}

function stripPrefix(s: string, prefix: string): string {
  const trimmed = s.trim();
  return trimmed.startsWith(prefix)
    ? trimmed.slice(prefix.length).trim()
    : trimmed;
}
