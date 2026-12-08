import { LucideCheck, LucideCopy } from "lucide-react";

import { IconButton } from "@/components/icon-button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function CopyContentButton({ content }: { content: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <IconButton
      variant="outline"
      label={copied ? "Copied" : "Copy content"}
      onClick={() => copy(content)}
    >
      {copied ? <LucideCheck /> : <LucideCopy />}
    </IconButton>
  );
}
