import type { Expense, Category, SortOption } from "./types";

function getTotal(expenses: Expense[]): number {
  return expenses.reduce((prev, curr) => prev + curr.amount, 0);
}

function createExpense(
  name: string,
  amount: number,
  category: Category,
  date: Date,
): Expense {
  const id: string = crypto.randomUUID();
  return { id, name, amount, category, date };
}

function addExpense(expenses: Expense[], expense: Expense): Expense[] {
  return [...expenses, expense];
}

function deleteExpense(expenses: Expense[], id: string): Expense[] {
  return [...expenses].filter((exp) => exp.id !== id);
}

function getExpense(expenses: Expense[], id: string): Expense | undefined {
  return [...expenses].find((exp) => exp.id === id);
}

function editExpense(
  expenses: Expense[],
  id: string,
  changes: Partial<Omit<Expense, "id">>,
): Expense[] {
  return expenses.map((exp) => {
    if (exp.id === id) {
      exp = { ...exp, ...changes };
    }
    return exp;
  });
}

function sortExpenses(expenses: Expense[], option: SortOption): Expense[] {
  switch (option) {
    case "highToLow":
      return [...expenses].sort((a, b) => b.amount - a.amount);
    case "lowToHigh":
      return [...expenses].sort((a, b) => a.amount - b.amount);
    case "newToOld":
      return [...expenses].sort((a, b) => b.date.getTime() - a.date.getTime());
    case "oldToNew":
      return [...expenses].sort((a, b) => a.date.getTime() - b.date.getTime());
    default:
      const missed: never = option;
      return missed;
  }
}

export {
  getTotal,
  createExpense,
  addExpense,
  deleteExpense,
  editExpense,
  sortExpenses,
  getExpense,
};
