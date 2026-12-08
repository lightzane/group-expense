import { useNavigate } from "react-router";

import { BackLink } from "@/components/back-link";
import { PageContainer } from "@/components/page-container";
import { routes } from "@/routes";
import { GroupExpenseForm } from "../components/group-expense-form";
import { createExpense } from "../data/repository";
import type { GroupExpenseInput } from "../types";

export function GroupExpenseCreatePage() {
  const navigate = useNavigate();

  const handleSubmit = async (input: GroupExpenseInput) => {
    const item = await createExpense(input);
    navigate(routes.expenseDetail.href(item.slug), { replace: true });
  };

  return (
    <PageContainer>
      <BackLink to={routes.home.href()} />
      <h1 className="text-xl font-semibold">New Group Expense</h1>
      <GroupExpenseForm onSubmit={handleSubmit} onCancel={() => navigate(routes.home.href())} />
    </PageContainer>
  );
}
