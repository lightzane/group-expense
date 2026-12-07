export function selectLine(textarea: HTMLTextAreaElement, line?: number) {
  textarea.focus();
  if (!line) return;

  const lines = textarea.value.split("\n");
  const start = lines.slice(0, line - 1).reduce((sum, l) => sum + l.length + 1, 0);
  textarea.setSelectionRange(start, start + (lines[line - 1]?.length ?? 0));
}
