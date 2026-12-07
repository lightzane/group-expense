// Shorter version: pnpm vitest run settlement
import { calculateSettlement } from "@/features/group-expense/lib/calculator.min.js";
import { describe, expect, it } from "vitest";

const DOCUMENT = `
All amounts are in PHP.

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
620 - Netflix (Ben) - Ana (paid)
`;

describe("calculateSettlement", () => {
  it("records outstanding debts per expense", () => {
    const { expenses } = calculateSettlement(DOCUMENT);

    expect(expenses.find((e) => e.description === "groceries")?.debts).toEqual([
      { from: "Ana", to: "Mia", amount: 300 },
    ]);

    expect(expenses.find((e) => e.description === "electricity")?.debts).toEqual([
      { from: "Leo", to: "Ben", amount: 600 },
      { from: "Ana", to: "Ben", amount: 600 },
    ]);

    expect(expenses.find((e) => e.description === "water")?.debts).toEqual([
      { from: "Ben", to: "Leo", amount: 225 },
      { from: "Mia", to: "Leo", amount: 225 },
      { from: "Ana", to: "Leo", amount: 225 },
    ]);

    expect(expenses.find((e) => e.description === "internet")?.debts).toEqual([]);

    expect(expenses.find((e) => e.description === "chocolate cake")).toMatchObject({
      alreadyPaid: ["Ana"],
      debts: [],
    });

    expect(expenses.find((e) => e.description === "food")?.debts).toEqual([
      { from: "Mia", to: "Ana", amount: 600 },
    ]);

    expect(expenses.find((e) => e.description === "Medicine")?.debts).toEqual([
      { from: "Leo", to: "Mia", amount: 600 },
    ]);

    expect(expenses.find((e) => e.description === "Lunch Delivery")).toMatchObject({
      alreadyPaid: ["Ben"],
      debts: [],
    });

    expect(expenses.find((e) => e.description === "Netflix")).toMatchObject({
      alreadyPaid: ["Ana"],
      debts: [],
    });
  });

  it('treats a "paid" word after a name as already paid', () => {
    const { expenses, totals, transfers } = calculateSettlement(DOCUMENT);

    expect(expenses.find((e) => e.description === "Lunch Delivery")).toMatchObject({
      debts: [],
      alreadyPaid: ["Ben"],
    });
    expect(expenses.find((e) => e.description === "Netflix")).toMatchObject({
      debts: [],
      alreadyPaid: ["Ana"],
    });

    expect(totals).toEqual({
      Ben: { owedToThem: 1200, theyOwe: 225, balance: 975 },
      Mia: { owedToThem: 900, theyOwe: 825, balance: 75 },
      Leo: { owedToThem: 675, theyOwe: 1200, balance: -525 },
      Ana: { owedToThem: 600, theyOwe: 1125, balance: -525 },
    });

    expect(transfers).toEqual([
      { from: "Leo", to: "Ben", amount: 525 },
      { from: "Ana", to: "Ben", amount: 450 },
      { from: "Ana", to: "Mia", amount: 75 },
    ]);
  });

  it.each([
    "Ana paid",
    "Ana (paid)",
    "Ana has paid",
    "Ana already paid",
    "Ana [paid]",
    "ana totally paid",
    "Ana paid already",
    "ANA PAID",
  ])('treats "%s" as already paid', (field) => {
    const { balances, expenses } = calculateSettlement(
      `Pair (Ben, Ana)\n620 - Netflix (Ben) - ${field}`,
    );

    expect(balances).toEqual({ Ben: 0, Ana: 0 });
    expect(expenses[0]).toMatchObject({ debts: [], alreadyPaid: ["Ana"] });
  });

  it('does not treat "unpaid" as the word paid', () => {
    const { expenses } = calculateSettlement("Pair (Ben, Ana)\n620 - Netflix (Ben) - Ana unpaid");

    expect(expenses[0]?.alreadyPaid).toEqual([]);
    expect(expenses[0]?.debts).toHaveLength(1);
  });

  it('rejects "paid" with no name', () => {
    expect(() => calculateSettlement("Pair (Ben, Ana)\n620 - Netflix (Ben) - paid")).toThrow(
      "Missing a name",
    );
  });

  it.each([
    "Ana not paid",
    "Ana has not paid",
    "Ana hasn't paid",
    "Ana hasnt paid",
    "Ana never paid",
    "Ana unpaid",
    "Ana (not paid)",
    "ANA NOT PAID",
  ])('treats "%s" as still owed', (field) => {
    const { balances, expenses } = calculateSettlement(
      `Pair (Ben, Ana)\n620 - Netflix (Ben) - ${field}`,
    );

    expect(balances).toEqual({ Ben: 620, Ana: -620 });
    expect(expenses[0]).toMatchObject({
      alreadyPaid: [],
      debts: [{ from: "Ana", to: "Ben", amount: 620 }],
    });
  });

  it.each(["not paid", "unpaid"])('rejects "%s" with no name', (field) => {
    expect(() => calculateSettlement(`Pair (Ben, Ana)\n620 - Netflix (Ben) - ${field}`)).toThrow(
      "Missing a name",
    );
  });

  it("lets a group line say who has not paid yet", () => {
    const { expenses, balances } = calculateSettlement(`
Trip (Ben, Mia, Ana)
- 900 - hotel (Ben) - Mia (paid), Ana not paid
`);

    expect(expenses[0]).toMatchObject({
      alreadyPaid: ["Mia"],
      debts: [{ from: "Ana", to: "Ben", amount: 300 }],
    });
    expect(balances).toEqual({ Ben: 300, Mia: 0, Ana: -300 });
  });
});
