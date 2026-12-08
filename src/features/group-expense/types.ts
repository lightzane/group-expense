export type IsoDateString = string;

export type GroupExpense = {
  id: string;
  slug: string;
  name: string;
  nameKey: string; // normalized name, unique-indexed
  content: string;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
};

export type GroupExpenseInput = Pick<GroupExpense, "name" | "content">;
