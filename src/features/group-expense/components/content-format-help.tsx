import { MarkdownContent } from "@/components/markdown-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { LucideCheck, LucideCopy, LucideInfo } from "lucide-react";
import { CONTENT_RULES_MARKDOWN, CONTENT_TEMPLATE_MARKDOWN } from "../format-guide/content-guide";
import { CONTENT_TEMPLATE } from "../format-guide/content-template";

export function ContentFormatHelp() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="ghost" size="sm">
          <LucideInfo /> Format guide
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[85dvh] flex-col gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="border-b p-6 pr-12">
          <DialogTitle>Format guide</DialogTitle>
          <DialogDescription>
            Copy the template, then replace the names and amounts.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 overflow-y-auto p-6">
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Template</h3>
              <Button type="button" size="sm" onClick={() => copy(CONTENT_TEMPLATE)}>
                {copied ? <LucideCheck /> : <LucideCopy />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <MarkdownContent content={CONTENT_TEMPLATE_MARKDOWN} />
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-semibold">How lines are read</h3>
            <MarkdownContent content={CONTENT_RULES_MARKDOWN} />
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
