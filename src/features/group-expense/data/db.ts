import Dexie, { type EntityTable } from "dexie";

import type { GroupExpense } from "../types";
import { createDevSeed } from "./seed.dev";

export const db = new Dexie("group-expense-app") as Dexie & {
  groupExpenses: EntityTable<GroupExpense, "id">;
};

db.version(1).stores({
  groupExpenses: "id, &slug, &nameKey, createdAt",
});

if (import.meta.env.DEV) {
  db.on("populate", (tx) => tx.table("groupExpenses").bulkAdd(createDevSeed()));
}
