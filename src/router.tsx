import { PageNotFound } from "@/components/page-not-found";
import { GroupExpenseCreatePage } from "@/features/group-expense/pages/group-expense-create-page";
import { GroupExpenseEditPage } from "@/features/group-expense/pages/group-expense-edit-page";
import { GroupExpenseListPage } from "@/features/group-expense/pages/group-expense-list-page";
import { GroupExpenseViewPage } from "@/features/group-expense/pages/group-expense-view-page";
import { routes } from "@/routes";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter(
  [
    { path: routes.home.path, element: <GroupExpenseListPage /> },
    { path: routes.expenseNew.path, element: <GroupExpenseCreatePage /> },
    { path: routes.expenseDetail.path, element: <GroupExpenseViewPage /> },
    { path: routes.expenseEdit.path, element: <GroupExpenseEditPage /> },
    { path: routes.notFound.path, element: <PageNotFound /> },
  ],
  { basename: import.meta.env.BASE_URL },
);
