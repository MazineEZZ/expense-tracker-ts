import type { Expense } from "../core/types";
import Total from "./Total";

export default function ExpensesOverview({
  expenses,
}: {
  expenses: Expense[];
}) {
  return (
    <div className="overview">
      <Total expenses={expenses} />
      <button className="add-expense">Add Expense</button>
    </div>
  );
}
