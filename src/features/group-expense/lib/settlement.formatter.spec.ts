import { describe, expect, it } from "vitest";
import { calculateSettlement } from "./calculator.min.js";
import { formatSettlement } from "./formatter.min.js";

const DOCUMENT = `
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

describe("formatSettlement", () => {
  const text = formatSettlement(calculateSettlement(DOCUMENT));

  it("lists the payments", () => {
    expect(text).toContain("| Leo | Ben | ₱525 |");
    expect(text).toContain("| Ana | Ben | ₱450 |");
    expect(text).toContain("| Ana | Mia | ₱75 |");
  });

  it("shows what is still owed for each expense, merging equal debts", () => {
    expect(text).toContain("Ben and Leo already paid; Ana owes Mia ₱300.");
    expect(text).toContain("Mia already paid; Leo and Ana owe Ben ₱600 each.");
    expect(text).toContain("Ben, Mia and Ana owe Leo ₱225 each.");
    expect(text).toContain("Mia owes Ana ₱600.");
    expect(text).toContain("Ben, Mia and Leo already paid, so nothing is owed.");

    expect(text).toContain(
      "~~**chocolate cake** (₱1,800, paid by Mia, share ₱900 each)~~: Ana already paid, so nothing is owed.",
    );
    expect(text).toContain("**Medicine** (₱600, paid by Mia): Leo owes Mia ₱600.");
    expect(text).toContain(
      "~~**Lunch Delivery** (₱450, paid by Ana)~~: Ben already paid, so nothing is owed.",
    );
    expect(text).toContain(
      "~~**Netflix** (₱620, paid by Ben)~~: Ana already paid, so nothing is owed.",
    );
  });

  it("explains each person's totals as a list", () => {
    expect(text).toContain(
      "- **Ben** receives ₱975\n" +
        "  - Is owed ₱1,200: Ana ₱600 and Leo ₱600\n" +
        "  - Owes ₱225: Leo ₱225",
    );

    expect(text).toContain(
      "- **Ana** pays ₱525\n" +
        "  - Is owed ₱600: Mia ₱600\n" +
        "  - Owes ₱1,125: Ben ₱600, Mia ₱300 and Leo ₱225",
    );
  });

  it("shows the totals per person", () => {
    expect(text).toContain("| Ben | ₱1,200 | ₱225 | +₱975 |");
    expect(text).toContain("| Mia | ₱900 | ₱825 | +₱75 |");
    expect(text).toContain("| Leo | ₱675 | ₱1,200 | -₱525 |");
    expect(text).toContain("| Ana | ₱600 | ₱1,125 | -₱525 |");
  });

  it("says everyone is settled when there is nothing to pay", () => {
    const settled = formatSettlement(calculateSettlement("Pair (A, B)\n- 100 - lunch (A) - B"));
    expect(settled).toContain("Everyone is settled.");
    expect(settled).not.toContain("### Totals");
  });

  it("matches names ignoring case and extra spaces", () => {
    const { balances } = calculateSettlement(`
Flat (Rey, Tess)
- 100 - rent (rey) - TESS
200 - Medicine (tess) - REY
`);

    expect(balances).toEqual({ Tess: 200, Rey: -200 });
  });

  it("still rejects a name that is not in the group", () => {
    expect(() => calculateSettlement("Flat (Rey, Tess)\n- 100 - rent (Zed) - Tess")).toThrow(
      "is not in the group",
    );
  });

  it("shows debts that were already paid", () => {
    const settled = formatSettlement(
      calculateSettlement(`
Pair (Ben, Ana)
450 - Lunch Delivery (Ana) - Ben paid
620 - Netflix (Ben) - Ana (paid)
`),
    );

    expect(settled).toContain(
      "~~**Lunch Delivery** (₱450, paid by Ana)~~: Ben already paid, so nothing is owed.",
    );
    expect(settled).toContain(
      "~~**Netflix** (₱620, paid by Ben)~~: Ana already paid, so nothing is owed.",
    );
    expect(settled).toContain("Everyone is settled.");
    expect(settled).not.toContain("### Totals");
  });

  it("keeps the totals when debts cancel each other out", () => {
    const settled = formatSettlement(
      calculateSettlement(`
Pair (Ben, Ana)
100 - Lunch (Ben) - Ana
100 - Coffee (Ana) - Ben
`),
    );

    expect(settled).toContain("Everyone is settled.");
    expect(settled).toContain("### Totals");
    expect(settled).toContain("| Ben | ₱100 | ₱100 | ₱0 |");
  });
});
