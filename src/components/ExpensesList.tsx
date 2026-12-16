import type { ReactElement } from "react";
import type { Expense } from "../core/types";
import Item from "./Item";
import type React from "react";
import { deleteExpense } from "../core/expenses";

export default function ExpensesList({
  expenses,
  setExpenses,
  setIsEditModalOpen,
  setSelectedItem,
}: {
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  setIsEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedItem: React.Dispatch<React.SetStateAction<string>>;
}): ReactElement {
  const delExpense = (id: string) => {
    setExpenses(() => deleteExpense(expenses, id));
  };
  return (
    <div className="expenses-container">
      <ul className="expenses-list">
        {expenses.map((exp) => (
          <Item
            key={exp.id}
            expense={exp}
            delExpense={delExpense}
            setIsEditModalOpen={setIsEditModalOpen}
            setSelectedItem={setSelectedItem}
          />
        ))}
      </ul>
    </div>
  );
}
