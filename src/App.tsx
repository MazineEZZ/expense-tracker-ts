import type { Expense } from "./core/types";
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import "./style.css";
import type { CompProps } from "./components/comp-types";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import { getExpense } from "./core/expenses";
import { loadExpenses, saveExpenses } from "./storage/storage";

export default function App() {
  const loadedExpenses = loadExpenses();
  const [expenses, setExpenses] = useState<Expense[]>(loadedExpenses);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");

  useEffect(() => saveExpenses(expenses), [expenses]);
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
