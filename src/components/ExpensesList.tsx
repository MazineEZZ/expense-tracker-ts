import type { ReactElement } from "react";
import type { Expense } from "../core/types";
import Item from "./Item";
import type React from "react";

export default function ExpensesList({
  expenses,
  setIsEditModalOpen,
  setSelectedItem,
}: {
  expenses: Expense[];
  setIsEditModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedItem: React.Dispatch<React.SetStateAction<string>>;
}): ReactElement {
  return (
    <div className="expenses-container">
      <ul className="expenses-list">
        {expenses.map((exp) => (
          <Item
            key={exp.id}
            expense={exp}
            setIsEditModalOpen={setIsEditModalOpen}
            setSelectedItem={setSelectedItem}
          />
        ))}
      </ul>
    </div>
  );
}
