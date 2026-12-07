import type { ReactElement } from "react";
import { getTotal } from "../core/expenses";
import type { Expense } from "../core/types";

interface TotalProps {
  expenses: Expense[];
}

export default function Total({ expenses }: TotalProps): ReactElement {
  return (
    <div className="total">
      {Intl.NumberFormat("fr-MA", {
        style: "currency",
        currency: "MAD",
      }).format(getTotal(expenses))}
    </div>
  );
}
