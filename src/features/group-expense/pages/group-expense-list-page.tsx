import { routes } from "@/routes";
import { Link } from "react-router";
import { useGroupExpenseStore } from "../store";

export function GroupExpenseListPage() {
  const items = useGroupExpenseStore((s) => s.items);

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-4 text-xl font-semibold">Group Expenses</h1>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <Link to={routes.expenseDetail.href(item.slug)} className="underline">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
