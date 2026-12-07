import { Button } from "@/components/ui/button";
import { useSelection } from "@/hooks/use-selection";
import { routes } from "@/routes";
import { LucidePlus } from "lucide-react";
import { Link } from "react-router";
import { GroupExpenseSelectionBar } from "../components/group-expense-selection-bar";
import { GroupExpenseTable } from "../components/group-expense-table";
import { useGroupExpenseStore } from "../store";

export function GroupExpenseListPage() {
  const items = useGroupExpenseStore((s) => s.items);
  const remove = useGroupExpenseStore((s) => s.remove);
  const removeMany = useGroupExpenseStore((s) => s.removeMany);
  const selection = useSelection();

  const deleteSelected = () => {
    removeMany([...selection.ids]);
    selection.cancel();
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <header className="flex min-h-9 items-center justify-between">
        <h1 className="text-xl font-semibold">Group Expenses</h1>
        {selection.active ? (
          <GroupExpenseSelectionBar
            count={selection.ids.size}
            onCancel={selection.cancel}
            onDelete={deleteSelected}
          />
        ) : (
          <Button asChild size="sm">
            <Link to={routes.expenseNew.href()}>
              <LucidePlus /> New
            </Link>
          </Button>
        )}
      </header>
      <GroupExpenseTable items={items} selection={selection} onDelete={remove} />
    </div>
  );
}
