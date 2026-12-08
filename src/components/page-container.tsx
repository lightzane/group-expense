import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function PageContainer({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto max-w-2xl space-y-4 p-6", className)} {...props} />;
}
