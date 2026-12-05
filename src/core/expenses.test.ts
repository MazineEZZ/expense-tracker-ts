import { describe, it, expect } from "vitest";
import {
  getTotal,
  createExpense,
  addExpense,
  deleteExpense,
  editExpense,
  sortExpenses,
} from "./expenses";
import type { Expense } from "./types";

const lunch: Expense = {
  id: "1",
  name: "Lunch",
  amount: 5,
  category: "food",
  date: new Date("2026-12-01"),
};
const taxi: Expense = {
  id: "2",
  name: "Taxi",
  amount: 30,
  category: "transport",
  date: new Date("2026-12-03"),
};
const rent: Expense = {
  id: "3",
  name: "Rent",
  amount: 100,
  category: "housing",
  date: new Date("2026-12-02"),
};

const ids = (list: Expense[]) => list.map((e) => e.id);

describe("getTotal", () => {
  it("returns 0 for an empty list", () => {
    expect(getTotal([])).toBe(0);
  });
  it("returns the amount for a single expense", () => {
    expect(getTotal([lunch])).toBe(5);
  });
  it("adds up several expenses", () => {
    expect(getTotal([lunch, taxi, rent])).toBe(135);
  });
});

describe("createExpense", () => {
  it("keeps the fields it was given", () => {
    const date = new Date("2026-12-01");
    const e = createExpense("Lunch", 5, "food", date);
    expect(e).toMatchObject({
      name: "Lunch",
      amount: 5,
      category: "food",
      date,
    });
  });
  it("gives each expense a different id", () => {
    const a = createExpense("A", 1, "food", new Date());
    const b = createExpense("A", 1, "food", new Date());
    expect(a.id).not.toBe(b.id);
  });
});

describe("addExpense", () => {
  it("returns the list with the new expense added", () => {
    expect(addExpense([lunch], taxi)).toEqual([lunch, taxi]);
  });
  it("does not change the original list", () => {
    const original: Expense[] = [lunch];
    addExpense(original, taxi);
    expect(original).toHaveLength(1);
  });
});

describe("deleteExpense", () => {
  it("removes the expense with that id", () => {
    expect(ids(deleteExpense([lunch, taxi], "1"))).toEqual(["2"]);
  });
  it("returns the same items if the id does not exist", () => {
    expect(deleteExpense([lunch, taxi], "nope")).toEqual([lunch, taxi]);
  });
  it("does not change the original list", () => {
    const original = [lunch, taxi];
    deleteExpense(original, "1");
    expect(original).toHaveLength(2);
  });
});

describe("editExpense", () => {
  it("changes only the fields that were passed", () => {
    const result = editExpense([lunch], "1", { amount: 9 });
    expect(result[0]).toEqual({ ...lunch, amount: 9 });
  });
  it("leaves other expenses untouched", () => {
    const result = editExpense([lunch, taxi], "1", { name: "Brunch" });
    expect(result[1]).toBe(taxi);
  });
  it("can set amount to 0", () => {
    const result = editExpense([lunch], "1", { amount: 0 });
    expect(result[0].amount).toBe(0);
  });
  it("does not change the original expense", () => {
    const original = [lunch];
    editExpense(original, "1", { amount: 99 });
    expect(original[0].amount).toBe(5);
  });
});

describe("sortExpenses", () => {
  const list = [lunch, taxi, rent];

  it("highToLow puts the biggest amount first", () => {
    expect(ids(sortExpenses(list, "highToLow"))).toEqual(["3", "2", "1"]);
  });
  it("lowToHigh puts the smallest amount first", () => {
    expect(ids(sortExpenses(list, "lowToHigh"))).toEqual(["1", "2", "3"]);
  });
  it("newToOld puts the newest date first", () => {
    expect(ids(sortExpenses(list, "newToOld"))).toEqual(["2", "3", "1"]);
  });
  it("oldToNew puts the oldest date first", () => {
    expect(ids(sortExpenses(list, "oldToNew"))).toEqual(["1", "3", "2"]);
  });
  it("does not change the original list", () => {
    sortExpenses(list, "highToLow");
    expect(ids(list)).toEqual(["1", "2", "3"]);
  });
});
