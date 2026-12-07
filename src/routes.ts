import { generatePath } from "react-router";

const EXPENSE_DETAIL = "/expenses/:slug";

export const routes = {
  home: {
    path: "/",
    href: () => "/",
  },
  expenseDetail: {
    path: EXPENSE_DETAIL,
    href: (slug: string) => generatePath(EXPENSE_DETAIL, { slug }),
  },
} as const;
