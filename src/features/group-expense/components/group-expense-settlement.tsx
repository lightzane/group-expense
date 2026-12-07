import { MarkdownContent } from "@/components/markdown-content";
import { toSettlementMarkdown } from "@/features/group-expense/lib/settlement";
import { useMemo } from "react";

export function GroupExpenseSettlement({ content }: { content: string }) {
  const markdown = useMemo(() => toSettlementMarkdown(content), [content]);
  return <MarkdownContent content={markdown} />;
}
