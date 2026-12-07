import { useNavigate } from "react-router";

import { BackLink } from "@/components/back-link";
import { routes } from "@/routes";
import { GroupExpenseForm } from "../components/group-expense-form";
import { useGroupExpenseStore, useIsNameTaken } from "../store";
import type { GroupExpenseInput } from "../types";

export function GroupExpenseCreatePage() {
  const navigate = useNavigate();
  const create = useGroupExpenseStore((s) => s.create);
  const isNameTaken = useIsNameTaken();

  const handleSubmit = (input: GroupExpenseInput) => {
    const item = create(input);
    navigate(routes.expenseDetail.href(item.slug), { replace: true });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <BackLink to={routes.home.href()} />
      <h1 className="text-xl font-semibold">New Group Expense</h1>
      <GroupExpenseForm
        isNameTaken={isNameTaken}
        onSubmit={handleSubmit}
        onCancel={() => navigate(routes.home.href())}
      />
    </div>
  );
}
