import { CATEGORIES, type Expense, type Category } from "../core/types";

function isCategory(value: unknown): value is Category {
  return (CATEGORIES as readonly string[]).includes(value as string);
}

function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses(): Expense[] {
  const raw = localStorage.getItem("expenses");
  if (raw === null) return [];

  const data: unknown = JSON.parse(raw);

  if (Array.isArray(data)) {
    return data
      .filter((exp) => isCategory(exp.category))
      .map((exp) => ({
        id: exp.id,
        name: exp.name,
        amount: exp.amount,
        category: exp.category,
        date: new Date(exp.date),
      }));
  }

  return [];
}

export { saveExpenses, loadExpenses };
