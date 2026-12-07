import { Button } from "@/components/ui/button";
import { LucideTrash2, LucideX } from "lucide-react";

type Props = {
  count: number;
  onCancel: () => void;
  onDelete: () => void;
};

export function GroupExpenseSelectionBar({ count, onCancel, onDelete }: Props) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground text-sm">{count} selected</span>
      <Button variant="ghost" size="sm" onClick={onCancel}>
        <LucideX /> Cancel
      </Button>
      <Button variant="destructive" size="sm" disabled={count === 0} onClick={onDelete}>
        <LucideTrash2 /> Delete
      </Button>
    </div>
  );
}
