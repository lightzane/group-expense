import { BackLink } from "@/components/back-link";
import { Button } from "@/components/ui/button";
import { routes } from "@/routes";
import { LucidePencil } from "lucide-react";
import { Link, useParams } from "react-router";
import { GroupExpenseNotFound } from "../components/group-expense-not-found";
import { GroupExpenseSettlement } from "../components/group-expense-settlement";
import { useGroupExpenseBySlug } from "../store";

export function GroupExpenseViewPage() {
  const { slug } = useParams();
  const item = useGroupExpenseBySlug(slug);

  if (!item) return <GroupExpenseNotFound />;

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <BackLink to={routes.home.href()} />
      <header className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-xl font-semibold break-words">{item.name}</h1>
        <Button asChild variant="outline" size="sm">
          <Link to={routes.expenseEdit.href(item.slug)}>
            <LucidePencil /> Edit
          </Link>
        </Button>
      </header>
      <GroupExpenseSettlement content={item.content} />
    </div>
  );
}
