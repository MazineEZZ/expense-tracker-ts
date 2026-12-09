import type { ReactElement } from "react";
import type { Expense } from "../core/types";
import { formatMoney } from "../utils/utils";

export default function ExpensesList({
  expenses,
}: {
  expenses: Expense[];
}): ReactElement {
  return (
    <div className="expenses-container">
      <ul className="expenses-list">
        {expenses.map((exp) => (
          <li key={exp.id}>
            <div className="expense-left">
              <div>
                <p className="expense name">{exp.name}</p>
                <p className="expense category">{exp.category}</p>
              </div>
              <p className="expense date">
                {exp.date.toLocaleDateString("fr-MA")}
              </p>
            </div>
            <div className="expense-right">
              <p>{formatMoney(exp.amount)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
