import { addExpense, createExpense } from "../core/expenses";
import { CATEGORIES, isCategory, type Expense } from "../core/types";
import { capitalize } from "../utils/utils";
import { useState } from "react";

function CategoriesList() {
  return CATEGORIES.map((cg) => (
    <option key={cg} value={cg}>
      {capitalize(cg)}
    </option>
  ));
}

function checkSubmission(
  name: string,
  amount: string,
  category: string,
  date: string,
  expenses: Expense[],
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>,
  closeModal: () => void,
) {
  if (
    name.trim() === "" ||
    amount === "" ||
    Number.isNaN(+amount) ||
    +amount <= 0 ||
    !isCategory(category)
  ) {
    alert("There is an error! Recheck the modal's fields");
    return;
  }

  setExpenses(
    addExpense(
      expenses,
      createExpense(
        name,
        +amount,
        category,
        date === "" ? new Date() : new Date(date),
      ),
    ),
  );
  closeModal();
}

export default function Modal({
  onClose,
  expenses,
  setExpenses,
}: {
  onClose: () => void;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  return (
    <div id="modal">
      <div className="modal-card">
        <div className="modal-header">
          <h2>Add Expense</h2>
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
            onClick={() =>
              checkSubmission(
                name,
                amount,
                category,
                date,
                expenses,
                setExpenses,
                onClose,
              )
            }
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
