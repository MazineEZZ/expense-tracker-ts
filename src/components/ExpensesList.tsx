import type { ReactElement } from "react";
import type { Expense, SortOption } from "../core/types";
import Item from "./Item";
import type React from "react";
import { deleteExpense, sortExpenses } from "../core/expenses";
import ListMenu from "./ListMenu";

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
    setExpenses(deleteExpense(expenses, id));
  };
  const sortExps = (option: SortOption) => {
    setExpenses(sortExpenses(expenses, option));
  };
  return (
    <div className="expenses-container">
      <ListMenu sortExps={sortExps} />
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
