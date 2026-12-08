/*
    This should only be included in DEV environment.

    To verify that this is excluded in production, do like so:

        pnpm build
        grep -r "Birthday" dist   # should print nothing

*/

import { normalizeName } from "@/features/group-expense/lib/name";
import { nowIso } from "@/lib/date";
import { slugify } from "@/lib/slugify";
import type { GroupExpense } from "../types";

const CONTENT = `All amounts are in PHP.

Household Expenses (Ben, Mia, Leo, Ana)
- 1200 - groceries (Mia) - Ben, Leo
- 2400 - electricity (Ben) - Mia
- 900 - water (Leo)
- 800 - internet (Ana) - Ben, Mia, Leo

Ben's Birthday Celebration (Mia, Ana)
- 1800 - chocolate cake (Mia) - Ana
- 1200 - food (Ana)

600 - Medicine (Mia) - Leo
450 - Lunch Delivery (Ana) - Ben paid
620 - Netflix (Ben) - Ana (paid)`;

export function createDevSeed(): GroupExpense[] {
  const name = "Household and Birthday Expenses";
  const now = nowIso();

  return [
    {
      id: crypto.randomUUID(),
      slug: slugify(name),
      name,
      nameKey: normalizeName(name),
      content: CONTENT,
      createdAt: now,
      updatedAt: now,
    },
  ];
}
