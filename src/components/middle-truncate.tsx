import { cn } from "@/lib/utils";

type Props = {
  text: string;
  tail?: number;
  className?: string;
};

export function MiddleTruncate({ text, tail = 8, className }: Props) {
  if (text.length <= tail) {
    return (
      <span title={text} className={cn("min-w-0 truncate", className)}>
        {text}
      </span>
    );
  }

  return (
    <span title={text} className={cn("flex min-w-0", className)}>
      <span className="truncate">{text.slice(0, -tail)}</span>
      <span className="shrink-0 whitespace-pre">{text.slice(-tail)}</span>
    </span>
  );
}
