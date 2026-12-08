import { nowIso } from "@/lib/date";
import { uniqueSlug } from "@/lib/slugify";
import { RESERVED_EXPENSE_SLUGS } from "@/routes";
import { normalizeName } from "../lib/name";
import type { GroupExpense, GroupExpenseInput } from "../types";
import { db } from "./db";
import { DuplicateNameError } from "./errors";

async function assertNameFree(nameKey: string, excludeId?: string) {
  const existing = await db.groupExpenses.where("nameKey").equals(nameKey).first();
  if (existing && existing.id !== excludeId) throw new DuplicateNameError();
}

export function createExpense({ name, content }: GroupExpenseInput): Promise<GroupExpense> {
  return db.transaction("rw", db.groupExpenses, async () => {
    const nameKey = normalizeName(name);
    await assertNameFree(nameKey);

    const slugs = (await db.groupExpenses.orderBy("slug").keys()) as string[];
    const taken = new Set([...slugs, ...RESERVED_EXPENSE_SLUGS]);
    const now = nowIso();

    const item: GroupExpense = {
      id: crypto.randomUUID(),
      slug: uniqueSlug(name, taken),
      name,
      nameKey,
      content,
      createdAt: now,
      updatedAt: now,
    };
    await db.groupExpenses.add(item);
    return item;
  });
}

export function updateExpense(id: string, { name, content }: GroupExpenseInput): Promise<void> {
  return db.transaction("rw", db.groupExpenses, async () => {
    const nameKey = normalizeName(name);
    await assertNameFree(nameKey, id);
    await db.groupExpenses.update(id, { name, nameKey, content, updatedAt: nowIso() });
  });
}

export const removeExpenses = (ids: string[]) => db.groupExpenses.bulkDelete(ids);
