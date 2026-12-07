import { generatePath } from "react-router";

const EXPENSE_NEW = "/expenses/new";
const EXPENSE_DETAIL = "/expenses/:slug";

export const routes = {
  home: {
    path: "/",
    href: () => "/",
  },
  expenseNew: {
    path: EXPENSE_NEW,
    href: () => EXPENSE_NEW,
  },
  expenseDetail: {
    path: EXPENSE_DETAIL,
    href: (slug: string) => generatePath(EXPENSE_DETAIL, { slug }),
  },
} as const;

/** Slugs that a static /expenses/* route would shadow. Keep in sync with the paths above. */
export const RESERVED_EXPENSE_SLUGS: ReadonlySet<string> = new Set(["new"]);
