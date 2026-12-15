import type React from "react";
import type { Expense } from "../core/types";
import { formatMoney } from "../utils/utils";

export default function Item({
  expense,
  delExpense,
  setIsEditModalOpen,
  setSelectedItem,
}: {
  expense: Expense;
  delExpense: (id: string) => void;
  setIsEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedItem: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <li>
      <div className="expense-left">
        <div>
          <p className="expense name">{expense.name}</p>
          <p className="expense category">{expense.category}</p>
        </div>
        <p className="expense date">
          {expense.date.toLocaleDateString("fr-MA")}
        </p>
      </div>
      <div className="expense-right">
        <p>{formatMoney(expense.amount)}</p>
      </div>
      <button
        className="edit-item"
        onClick={() => {
          setIsEditModalOpen(true);
          setSelectedItem(expense.id);
        }}
      >
        ✎
      </button>
      <button className="delete-item" onClick={() => delExpense(expense.id)}>
        ✕
      </button>
    </li>
  );
}
