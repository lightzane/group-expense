import { cn } from "@/lib/utils";

type Props = {
  text: string;
  tail?: number;
  className?: string;
};

export function MiddleTruncate({ text, tail = 8, className }: Props) {
  const head = text.slice(0, -tail);
  const end = text.slice(-tail);

  return (
    <span title={text} className={cn("flex min-w-0", className)}>
      <span className="truncate">{head}</span>
      <span className="shrink-0 whitespace-pre">{end}</span>
    </span>
  );
}
