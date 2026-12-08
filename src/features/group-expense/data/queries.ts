import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";

/** undefined = still loading. */
export const useGroupExpenses = () =>
  useLiveQuery(() => db.groupExpenses.orderBy("createdAt").reverse().toArray());

/** undefined = still loading, null = not found. */
export const useGroupExpenseBySlug = (slug?: string) =>
  useLiveQuery(
    async () =>
      slug ? ((await db.groupExpenses.where("slug").equals(slug).first()) ?? null) : null,
    [slug],
  );
