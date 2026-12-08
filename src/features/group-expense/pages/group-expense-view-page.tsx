import { LucidePencil, LucideTrash2 } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";

import { BackLink } from "@/components/back-link";
import { useConfirm } from "@/hooks/use-confirm";
import { routes } from "@/routes";

import { IconButton } from "@/components/icon-button";
import { PageContainer } from "@/components/page-container";
import { CopyContentButton } from "@/features/group-expense/components/copy-content-button";
import { GroupExpenseDeleteDialog } from "../components/group-expense-delete-dialog";
import { GroupExpenseNotFound } from "../components/group-expense-not-found";
import { GroupExpenseSettlement } from "../components/group-expense-settlement";
import { useGroupExpenseBySlug } from "../data/queries";
import { removeExpenses } from "../data/repository";
import type { GroupExpense } from "../types";

export function GroupExpenseViewPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = useGroupExpenseBySlug(slug);
  const confirm = useConfirm<GroupExpense[]>();

  if (item === undefined) return null; // still loading
  if (item === null) return <GroupExpenseNotFound />;

  const handleConfirm = async () => {
    navigate(routes.home.href(), { replace: true });
    await removeExpenses([item.id]);
  };

  return (
    <PageContainer>
      <BackLink to={routes.home.href()} />
      <header className="flex items-start justify-between gap-4">
        <h1 className="min-w-0 text-xl font-semibold break-words">{item.name}</h1>
        <div className="flex shrink-0 gap-2">
          <div className="flex shrink-0 gap-2">
            <CopyContentButton content={item.content} />
            <IconButton asChild variant="outline" label="Edit">
              <Link to={routes.expenseEdit.href(item.slug)}>
                <LucidePencil />
              </Link>
            </IconButton>
            <IconButton variant="destructive" label="Delete" onClick={() => confirm.ask([item])}>
              <LucideTrash2 />
            </IconButton>
          </div>
        </div>
      </header>
      <GroupExpenseSettlement content={item.content} />
      <GroupExpenseDeleteDialog
        open={confirm.open}
        onOpenChange={confirm.onOpenChange}
        items={confirm.value}
        onConfirm={handleConfirm}
      />
    </PageContainer>
  );
}
