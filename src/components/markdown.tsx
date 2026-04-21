import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { RecallCard } from "./recall-card";

type CustomBlockRenderer = (content: string) => React.ReactElement;

const CUSTOM_BLOCKS: Record<string, CustomBlockRenderer> = {
  recall: (content) => <RecallCard content={content} />,
};

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        pre(props) {
          const child = props.children as React.ReactElement<{
            className?: string;
            children?: React.ReactNode;
          }>;
          const className = child?.props?.className ?? "";
          const match = className.match(/language-([\w-]+)/);
          const lang = match?.[1];

          if (lang && CUSTOM_BLOCKS[lang]) {
            const content = extractText(child.props?.children);
            return CUSTOM_BLOCKS[lang](content);
          }

          return <pre {...props} />;
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

function extractText(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return extractText(props.children);
  }
  return "";
}
