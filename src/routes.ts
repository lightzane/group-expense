import { generatePath } from "react-router";

const EXPENSE_NEW = "/expenses/new";
const EXPENSE_DETAIL = "/expenses/:slug";
const EXPENSE_EDIT = "/expenses/:slug/edit";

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
  expenseEdit: {
    path: EXPENSE_EDIT,
    href: (slug: string) => generatePath(EXPENSE_EDIT, { slug }),
  },
  notFound: {
    path: "*",
  },
} as const;

/** Slugs that a static /expenses/* route would shadow. Keep in sync with the paths above. */
export const RESERVED_EXPENSE_SLUGS: ReadonlySet<string> = new Set(["new"]);
