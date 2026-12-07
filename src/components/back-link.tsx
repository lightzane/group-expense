import { LucideArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  to: string;
  children?: ReactNode;
};

export function BackLink({ to, children = "Back" }: Props) {
  return (
    <Link
      to={to}
      className="text-muted-foreground hover:text-foreground mb-8 flex w-fit items-center gap-1.5 text-sm"
    >
      <LucideArrowLeft className="size-4" />
      {children}
    </Link>
  );
}
