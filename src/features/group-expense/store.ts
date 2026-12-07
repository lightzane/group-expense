import { normalizeName } from "@/features/group-expense/name";
import { nowIso } from "@/lib/date";
import { uniqueSlug } from "@/lib/slugify";
import { RESERVED_EXPENSE_SLUGS } from "@/routes";
import { create } from "zustand";
import { createDevSeed } from "./seed.dev";
import type { GroupExpense, GroupExpenseInput } from "./types";

type GroupExpenseStore = {
  items: GroupExpense[];
  create: (input: GroupExpenseInput) => GroupExpense;
  update: (id: string, input: GroupExpenseInput) => void;
  remove: (id: string) => void;
  removeMany: (ids: string[]) => void;
};

export const useGroupExpenseStore = create<GroupExpenseStore>((set, get) => ({
  items: import.meta.env.DEV ? createDevSeed() : [],

  create: ({ name, content }) => {
    const taken = new Set([...get().items.map((i) => i.slug), ...RESERVED_EXPENSE_SLUGS]);
    const now = nowIso();
    const item: GroupExpense = {
      id: crypto.randomUUID(),
      slug: uniqueSlug(name, taken),
      name,
      content,
      createdAt: now,
      updatedAt: now,
    };
    set((s) => ({ items: [item, ...s.items] }));
    return item;
  },

  update: (id, { name, content }) =>
    set((s) => ({
      items: s.items.map(
        (i) => (i.id === id ? { ...i, name, content, updatedAt: nowIso() } : i), //
      ),
    })),

  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

  removeMany: (ids) => {
    const drop = new Set(ids);
    set((s) => ({ items: s.items.filter((i) => !drop.has(i.id)) }));
  },
}));

export const useGroupExpenseBySlug = (slug?: string) =>
  useGroupExpenseStore((s) => s.items.find((i) => i.slug === slug));

export const useIsNameTaken = (excludeId?: string) => {
  const items = useGroupExpenseStore((s) => s.items);

  return (name: string) => {
    const key = normalizeName(name);
    return items.some((i) => i.id !== excludeId && normalizeName(i.name) === key);
  };
};
