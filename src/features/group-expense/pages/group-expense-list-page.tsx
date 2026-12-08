import { LucidePlus } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import { useConfirm } from "@/hooks/use-confirm";
import { useSelection } from "@/hooks/use-selection";
import { routes } from "@/routes";

import { PageContainer } from "@/components/page-container";
import { GroupExpenseDeleteDialog } from "../components/group-expense-delete-dialog";
import { GroupExpenseSelectionBar } from "../components/group-expense-selection-bar";
import { GroupExpenseTable } from "../components/group-expense-table";
import { useGroupExpenses } from "../data/queries";
import { removeExpenses } from "../data/repository";
import type { GroupExpense } from "../types";

export function GroupExpenseListPage() {
  const items = useGroupExpenses();
  const selection = useSelection();
  const confirm = useConfirm<GroupExpense[]>();

  const askDeleteSelected = () =>
    confirm.ask(items?.filter((item) => selection.ids.has(item.id)) ?? []);

  const handleConfirm = async () => {
    await removeExpenses((confirm.value ?? []).map((item) => item.id));
    selection.cancel();
  };

  return (
    <PageContainer>
      <header className="flex min-h-9 items-center justify-between">
        <h1 className="text-xl font-semibold">Group Expenses</h1>
        {selection.active ? (
          <GroupExpenseSelectionBar
            count={selection.ids.size}
            onCancel={selection.cancel}
            onDelete={askDeleteSelected}
          />
        ) : (
          <Button asChild size="sm">
            <Link to={routes.expenseNew.href()}>
              <LucidePlus /> New
            </Link>
          </Button>
        )}
      </header>
      {items && (
        <GroupExpenseTable
          items={items}
          selection={selection}
          onDelete={(item) => confirm.ask([item])}
        />
      )}
      <GroupExpenseDeleteDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        items={confirm.value}
        onConfirm={handleConfirm}
      />
    </PageContainer>
  );
}
