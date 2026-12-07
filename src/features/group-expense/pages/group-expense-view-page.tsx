import { BackLink } from "@/components/back-link";
import { GroupExpenseSettlement } from "@/features/group-expense/components/group-expense-settlement";
import { routes } from "@/routes";
import { useParams } from "react-router";
import { useGroupExpenseBySlug } from "../store";

export function GroupExpenseViewPage() {
  const { slug } = useParams();
  const item = useGroupExpenseBySlug(slug);

  if (!item) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 p-6">
        <BackLink to={routes.home.href()} />
        <p>Not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <BackLink to={routes.home.href()} />
      <h1 className="text-xl font-semibold">{item.name}</h1>
      <GroupExpenseSettlement content={item.content} />
    </div>
  );
}
