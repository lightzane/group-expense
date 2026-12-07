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
  isNameTaken: (name: string) => boolean;
  onSubmit: (input: GroupExpenseInput) => void;
  onCancel: () => void;
};

export function GroupExpenseForm({
  initial, //
  submitLabel = "Create",
  isNameTaken,
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [nameError, setNameError] = useState<string | null>(null);
  const [error, setError] = useState<ContentError | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const canSubmit = name.trim() !== "" && content.trim() !== "";

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    setNameError(null);
  };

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

    if (isNameTaken(name)) {
      setNameError("A group expense with this name already exists.");
      nameRef.current?.focus();
      return;
    }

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
          ref={nameRef}
          value={name}
          onChange={handleNameChange}
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? "name-error" : undefined}
          placeholder="e.g. Weekend trip"
        />
        {nameError && (
          <p id="name-error" role="alert" className="text-destructive text-sm">
            {nameError}
          </p>
        )}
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
