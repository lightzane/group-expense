import type { Settlement } from "./settlement.calculator.js";

declare module "@/features/group-expense/lib/formatter.min.js" {
  /**
   * Turns the result of `calculateSettlement` into a Markdown answer: the payments,
   * what is still owed per expense, and per-person totals.
   *
   * The output uses tables and strikethrough, so render it with GitHub-flavoured Markdown.
   *
   * @param settlement - The value returned by `calculateSettlement`.
   * @returns A Markdown string.
   *
   * @example
   * const answer = formatSettlement(calculateSettlement(documentText));
   */
  export function formatSettlement({ totals, expenses, transfers }: Settlement): string;
}
