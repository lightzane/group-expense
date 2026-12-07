declare module "@/features/group-expense/lib/calculator.min.js" {
  export type Transfer = {
    from: string;
    to: string;
    amount: number;
  };
  export type ExpenseDetail = {
    description: string;
    amount: number;
    kind: "group" | "standalone";
    paidBy: string;
    share?: number;
    alreadyPaid: string[];
    debts: Transfer[];
  };
  export type PersonTotals = {
    owedToThem: number;
    theyOwe: number;
    balance: number;
  };
  export type Settlement = {
    balances: Record<string, number>;
    totals: Record<string, PersonTotals>;
    expenses: ExpenseDetail[];
    transfers: Transfer[];
  };
  /**
   * Works out who still owes whom from informal expense records.
   * Names are case-insensitive.
   *
   * @param text - The expense document.
   * @returns Balances, totals, per-expense details and the payments that settle everyone.
   * @throws If a name is not in the group or a record cannot be read.
   *
   * @example
   * const { balances, transfers } = calculateSettlement(`
   * Trip (Ben, Mia, Ana)
   * - 900 - hotel (Ben) - Mia, Ana not paid
   * - 300 - taxi (Mia)
   * 600 - Medicine (Mia) - Ben
   * 450 - Lunch (Ana) - Ben paid
   * `);
   * // balances  -> { Ben: -400, Mia: 800, Ana: -400 }
   * // transfers -> [{ from: "Ben", to: "Mia", amount: 400 }, { from: "Ana", to: "Mia", amount: 400 }]
   */
  export function calculateSettlement(text: string): Settlement;
}
