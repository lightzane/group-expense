import { useNavigate, useParams } from "react-router";

import { BackLink } from "@/components/back-link";
import { PageContainer } from "@/components/page-container";
import { routes } from "@/routes";
import { GroupExpenseForm } from "../components/group-expense-form";
import { GroupExpenseNotFound } from "../components/group-expense-not-found";
import { useGroupExpenseBySlug } from "../data/queries";
import { updateExpense } from "../data/repository";
import type { GroupExpenseInput } from "../types";

export function GroupExpenseEditPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = useGroupExpenseBySlug(slug);

  if (item === undefined) return null; // still loading
  if (item === null) return <GroupExpenseNotFound />;

  const viewHref = routes.expenseDetail.href(item.slug);

  const handleSubmit = async (input: GroupExpenseInput) => {
    await updateExpense(item.id, input);
    navigate(viewHref, { replace: true });
  };

  return (
    <PageContainer>
      <BackLink to={viewHref} />
      <h1 className="text-xl font-semibold">Edit Group Expense</h1>
      <GroupExpenseForm
        initial={{ name: item.name, content: item.content }}
        submitLabel="Save"
        onSubmit={handleSubmit}
        onCancel={() => navigate(viewHref)}
      />
    </PageContainer>
  );
}
