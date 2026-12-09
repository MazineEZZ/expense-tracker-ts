import type { Expense } from "../core/types";
import ExpensesList from "./ExpensesList";
import ExpensesOverview from "./ExpensesOverview";

export default function Content({ expenses }: { expenses: Expense[] }) {
  return (
    <div className="content">
      <ExpensesOverview expenses={expenses} />
      <ExpensesList expenses={expenses} />
    </div>
  );
}
