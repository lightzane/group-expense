import {
  calculateSettlement,
  type Settlement,
} from "@/features/group-expense/lib/calculator.min.js";
import { formatSettlement } from "@/features/group-expense/lib/formatter.min.js";

export type ContentError = { message: string; line?: number };

function attempt(content: string): Settlement | Error {
  try {
    return calculateSettlement(content);
  } catch (error) {
    return error instanceof Error ? error : new Error(String(error));
  }
}

/** The calculator throws while reading a line, so the first failing prefix ends at the bad line. */
function findErrorLine(content: string): number | undefined {
  const lines = content.split("\n");
  for (let n = 1; n <= lines.length; n++) {
    if (attempt(lines.slice(0, n).join("\n")) instanceof Error) return n;
  }
}

/** Returns null when the content is valid. Pass the raw (untrimmed) text so line numbers match. */
export function validateContent(content: string): ContentError | null {
  const outcome = attempt(content);

  if (outcome instanceof Error) {
    return { message: outcome.message, line: findErrorLine(content) };
  }
  if (outcome.expenses.length === 0) {
    return {
      message: "No expenses were found. Check the format guide for the supported line types.",
    };
  }
  return null;
}

/** Only call with content that already passed validateContent. */
export const toSettlementMarkdown = (content: string): string =>
  formatSettlement(calculateSettlement(content));
