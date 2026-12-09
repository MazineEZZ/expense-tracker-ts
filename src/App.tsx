import type { Expense } from "./core/types";
import { useState } from "react";
import { addExpense, createExpense } from "./core/expenses";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";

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
  return (
    <div id="app-container">
      <Sidebar />
      <Content expenses={expenses} />
    </div>
  );
}
