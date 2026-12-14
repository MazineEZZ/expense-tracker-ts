import { CATEGORIES } from "../core/types";
import { capitalize } from "../utils/utils";
import { useState } from "react";

function CategoriesList() {
  return CATEGORIES.map((cg) => (
    <option key={cg} value={cg}>
      {capitalize(cg)}
    </option>
  ));
}

export default function ExpenseModal({
  onClose,
  expense,
  submitExpense,
  type,
}: {
  onClose: () => void;
  expense: {
    name: string;
    amount: string;
    category: string;
    date: string;
  };
  submitExpense: (
    name: string,
    amount: string,
    category: string,
    date: string,
  ) => void;
  type: "add" | "edit";
}) {
  const [name, setName] = useState(expense.name);
  const [amount, setAmount] = useState(String(expense.amount));
  const [category, setCategory] = useState(String(expense.category));
  const [date, setDate] = useState(expense.date);

  return (
    <div id="modal">
      <div className="modal-card">
        <div className="modal-header">
          <h2>{`${capitalize(type)} Expense`}</h2>
          <button onClick={onClose} id="close-modal" aria-label="Close">
            &times;
          </button>
        </div>
        <form className="modal-form">
          <p>
            <label htmlFor="modal-name">Name:</label>
            <input
              type="text"
              id="modal-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </p>
          <p>
            <label htmlFor="modal-amount">Amount:</label>
            <input
              type="number"
              id="modal-amount"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </p>
          <p>
            <label htmlFor="modal-category">Category:</label>
            <select
              name="category"
              id="modal-category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" disabled>
                -- Choose a category --
              </option>
              <CategoriesList />
            </select>
          </p>
          <p>
            <label htmlFor="modal-date">Date:</label>
            <input
              type="date"
              id="modal-date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </p>
          <button
            id="modal-submit"
            type="button"
            onClick={() => submitExpense(name, amount, category, date)}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
