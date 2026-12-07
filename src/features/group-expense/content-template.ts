export const TEMPLATE_LINES = {
  note: "All amounts are in PHP.",
  group: "Trip Expenses (Ben, Mia, Leo)",
  groupExpense: "- 1200 - Dinner (Mia) - Ben",
  groupExpensePayerOnly: "- 900 - Taxi (Leo)",
  standalone: "600 - Breakfast (Mia) - Leo",
  standalonePaid: "450 - Lunch (Leo) - Ben paid",
} as const;

export const CONTENT_TEMPLATE = [
  TEMPLATE_LINES.note,
  "",
  TEMPLATE_LINES.group,
  TEMPLATE_LINES.groupExpense,
  TEMPLATE_LINES.groupExpensePayerOnly,
  "",
  TEMPLATE_LINES.standalone,
  TEMPLATE_LINES.standalonePaid,
].join("\n");
