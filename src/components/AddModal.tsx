import { addExpense, createExpense } from "../core/expenses";
import { isCategory, type Expense } from "../core/types";
import ExpenseModal from "./Modal";

export default function AddModal({
  onClose,
  expenses,
  setExpenses,
}: {
  onClose: () => void;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
}) {
  function submitExpense(
    name: string,
    amount: string,
    category: string,
    date: string,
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
    onClose();
  }
  return (
    <ExpenseModal
      submitExpense={submitExpense}
      onClose={onClose}
      expense={{ name: "", amount: "", date: "", category: "" }}
      type="add"
    />
  );
}
