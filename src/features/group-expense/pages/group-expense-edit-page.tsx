import { BackLink } from "@/components/back-link";
import { routes } from "@/routes";
import { useNavigate, useParams } from "react-router";
import { GroupExpenseForm } from "../components/group-expense-form";
import { GroupExpenseNotFound } from "../components/group-expense-not-found";
import { useGroupExpenseBySlug, useGroupExpenseStore, useIsNameTaken } from "../store";
import type { GroupExpenseInput } from "../types";

export function GroupExpenseEditPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = useGroupExpenseBySlug(slug);
  const update = useGroupExpenseStore((s) => s.update);
  const isNameTaken = useIsNameTaken(item?.id); // must sit above the `if (!item)` early return

  if (!item) return <GroupExpenseNotFound />;

  const viewHref = routes.expenseDetail.href(item.slug);

  const handleSubmit = (input: GroupExpenseInput) => {
    update(item.id, input);
    navigate(viewHref, { replace: true });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <BackLink to={viewHref} />
      <h1 className="text-xl font-semibold">Edit Group Expense</h1>
      <GroupExpenseForm
        initial={{ name: item.name, content: item.content }}
        submitLabel="Save"
        isNameTaken={isNameTaken}
        onSubmit={handleSubmit}
        onCancel={() => navigate(viewHref)}
      />
    </div>
  );
}
