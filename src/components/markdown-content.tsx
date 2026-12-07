import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownMessageProps {
  content: string;
}

function balanceTone(children: ReactNode): string {
  const text = Array.isArray(children) ? children.join("") : String(children ?? "");

  if (text.startsWith("+₱")) return "text-green-600 dark:text-green-400";
  if (text.startsWith("-₱")) return "text-red-600 dark:text-red-400";
  return "";
}

export function MarkdownContent({ content }: MarkdownMessageProps) {
  return (
    <div className="text-sm leading-7 wrap-break-word">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h2 className="mt-5 mb-3 text-xl font-semibold tracking-tight first:mt-0">
              {children}
            </h2>
          ),

          h2: ({ children }) => (
            <h3 className="mt-5 mb-2 text-lg font-semibold first:mt-0">{children}</h3>
          ),

          h3: ({ children }) => <h4 className="mt-4 mb-2 text-base font-semibold">{children}</h4>,

          p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,

          ul: ({ children }) => <ul className="mb-3 ml-5 list-disc space-y-1">{children}</ul>,

          ol: ({ children }) => <ol className="mb-3 ml-5 list-decimal space-y-1">{children}</ol>,

          li: ({ children }) => <li className="pl-1">{children}</li>,

          strong: ({ children }) => <strong className="font-semibold">{children}</strong>,

          del: ({ children }) => <del className="text-muted-foreground">{children}</del>,

          blockquote: ({ children }) => (
            <blockquote className="border-primary/50 text-muted-foreground my-3 border-l-2 pl-4">
              {children}
            </blockquote>
          ),

          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium underline underline-offset-4"
            >
              {children}
            </a>
          ),

          code: ({ children }) => (
            <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-[0.9em]">
              {children}
            </code>
          ),

          pre: ({ children }) => (
            <pre className="bg-muted my-3 overflow-x-auto rounded-lg border p-4 text-xs leading-6 [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0">
              {children}
            </pre>
          ),

          hr: () => <hr className="border-border my-4" />,

          table: ({ children }) => (
            <div className="my-3 overflow-x-auto rounded-lg border">
              <table className="w-full border-collapse text-sm">{children}</table>
            </div>
          ),

          th: ({ children }) => (
            <th className="bg-muted border-b px-3 py-2 text-left font-semibold">{children}</th>
          ),

          // td: ({ children }) => <td className="border-b px-3 py-2">{children}</td>,
          td: ({ children }) => (
            <td className={`border-b px-3 py-2 ${balanceTone(children)}`}>{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
