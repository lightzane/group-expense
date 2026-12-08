import { MiddleTruncate } from "@/components/middle-truncate";
import { Checkbox } from "@/components/ui/checkbox";
import { TableCell, TableRow } from "@/components/ui/table";
import type { Selection } from "@/hooks/use-selection";
import { cn } from "@/lib/utils";
import { routes } from "@/routes";
import { useNavigate } from "react-router";
import type { GroupExpense } from "../types";
import { GroupExpenseRowActions } from "./group-expense-row-actions";

type Props = {
  item: GroupExpense;
  selection: Selection;
  onDelete: (item: GroupExpense) => void;
};

export function GroupExpenseRow({ item, selection, onDelete }: Props) {
  const navigate = useNavigate();
  const { active, ids, toggle, start } = selection;
  const selected = ids.has(item.id);

  const handleRowClick = () =>
    active ? toggle(item.id) : navigate(routes.expenseDetail.href(item.slug));

  return (
    <TableRow
      data-state={selected ? "selected" : undefined}
      className={cn("cursor-pointer", active && "select-none")}
      onClick={handleRowClick}
    >
      <TableCell>
        {active ? (
          <Checkbox
            checked={selected}
            onCheckedChange={() => toggle(item.id)}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Select ${item.name}`}
          />
        ) : (
          <GroupExpenseRowActions
            item={item}
            onSelect={() => start(item.id)}
            onDelete={() => onDelete(item)}
          />
        )}
      </TableCell>
      <TableCell>
        <MiddleTruncate text={item.name} />
      </TableCell>
    </TableRow>
  );
}
