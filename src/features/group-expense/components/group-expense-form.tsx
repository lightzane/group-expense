import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { validateContent, type ContentError } from "@/features/group-expense/lib/settlement";
import { selectLine } from "@/lib/textarea";
import { useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import type { GroupExpenseInput } from "../types";
import { ContentErrorAlert } from "./content-error-alert";
import { ContentFormatHelp } from "./content-format-help";

type Props = {
  initial?: GroupExpenseInput;
  submitLabel?: string;
  onSubmit: (input: GroupExpenseInput) => void;
  onCancel: () => void;
};

export function GroupExpenseForm({
  initial, //
  submitLabel = "Create",
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [error, setError] = useState<ContentError | null>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const canSubmit = name.trim() !== "" && content.trim() !== "";

  const handleContentChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setError(null);
  };

  const showError = (problem: ContentError) => {
    setError(problem);
    if (contentRef.current) selectLine(contentRef.current, problem.line);
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    const problem = validateContent(content);
    if (problem) return showError(problem);

    onSubmit({ name: name.trim(), content: content.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Weekend trip"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="content">Content</Label>
          <ContentFormatHelp />
        </div>
        <Textarea
          id="content"
          ref={contentRef}
          value={content}
          onChange={handleContentChange}
          aria-invalid={error ? true : undefined}
          spellCheck={false}
          className="min-h-80 font-mono text-sm"
        />
        {error && <ContentErrorAlert error={error} />}
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!canSubmit}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
