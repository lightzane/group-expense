import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { ContentError } from "@/features/group-expense/lib/settlement";
import { LucideCircleAlert } from "lucide-react";

export function ContentErrorAlert({ error }: { error: ContentError }) {
  return (
    <Alert variant="destructive">
      <LucideCircleAlert />
      <AlertTitle>{error.line ? `Line ${error.line}` : "Can't save yet"}</AlertTitle>
      <AlertDescription>{error.message}</AlertDescription>
    </Alert>
  );
}
