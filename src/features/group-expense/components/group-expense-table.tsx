import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Selection } from "@/hooks/use-selection";
import type { GroupExpense } from "../types";
import { GroupExpenseRow } from "./group-expense-row";

type Props = {
  items: GroupExpense[];
  selection: Selection;
  onDelete: (item: GroupExpense) => void;
};

export function GroupExpenseTable({ items, selection, onDelete }: Props) {
  if (items.length === 0) {
    return <p className="text-muted-foreground py-8 text-center text-sm">No group expenses yet.</p>;
  }

  return (
    <Table className="table-fixed">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-14">
            <span className="sr-only">Actions</span>
          </TableHead>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <GroupExpenseRow key={item.id} item={item} selection={selection} onDelete={onDelete} />
        ))}
      </TableBody>
    </Table>
  );
}
