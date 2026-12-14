import type { Expense } from "./core/types";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import "./style.css";
import type { CompProps } from "./components/comp-types";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import { getExpense } from "./core/expenses";

const sample: Expense[] = [
  {
    id: "1",
    name: "Lunch",
    amount: 5,
    category: "food",
    date: new Date("2026-12-01"),
  },
  {
    id: "2",
    name: "Taxi",
    amount: 30,
    category: "transport",
    date: new Date("2026-12-03"),
  },
  {
    id: "3",
    name: "Rent",
    amount: 100,
    category: "housing",
    date: new Date("2026-12-02"),
  },
];

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(sample);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const props: CompProps = {
    expenses,
    setExpenses,
    isAddModalOpen,
    setIsAddModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    selectedItem,
    setSelectedItem,
  };

  return (
    <div id="app-container">
      {isAddModalOpen && (
        <AddModal
          onClose={() => setIsAddModalOpen(false)}
          expenses={expenses}
          setExpenses={setExpenses}
        />
      )}
      {isEditModalOpen && (
        <EditModal
          onClose={() => setIsEditModalOpen(false)}
          expense={getExpense(expenses, selectedItem) as Expense}
          expenses={expenses}
          setExpenses={setExpenses}
        />
      )}
      <Sidebar />
      <Content props={props} />
    </div>
  );
}
