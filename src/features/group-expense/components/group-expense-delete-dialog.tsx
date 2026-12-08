import { MiddleTruncate } from "@/components/middle-truncate";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import type { GroupExpense } from "../types";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items?: GroupExpense[];
  onConfirm: () => void;
};

export function GroupExpenseDeleteDialog({ open, onOpenChange, items, onConfirm }: Props) {
  if (!items) return null;

  const single = items.length === 1;
  const subject = single ? "This group expense" : "These group expenses";

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className="min-w-0">
          <AlertDialogTitle className="flex w-full min-w-0 items-baseline justify-center sm:justify-start">
            {single ? (
              <>
                <span className="shrink-0 whitespace-pre">Delete </span>
                <MiddleTruncate text={`"${items[0].name}"`} />
                <span className="shrink-0">?</span>
              </>
            ) : (
              `Delete ${items.length} group expenses?`
            )}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {subject} will be permanently deleted from this device. This can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
