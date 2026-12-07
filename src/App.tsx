import type { Expense } from "./core/types";
import Total from "./components/Total";
import ExpenseList from "./components/ExpenseList";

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
  return (
    <div id="app-container">
      <Total expenses={sample} />
      <ExpenseList expenses={sample} />
    </div>
  );
}
