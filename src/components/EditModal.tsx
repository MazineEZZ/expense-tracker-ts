import { editExpense } from "../core/expenses";
import { isCategory, type Expense } from "../core/types";
import ExpenseModal from "./Modal";

export default function EditModal({
  onClose,
  expense,
  expenses,
  setExpenses,
}: {
  onClose: () => void;
  expense: Expense;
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
      editExpense(expenses, expense.id, {
        name,
        amount: +amount,
        category,
        date: new Date(date),
      }),
    );
    onClose();
  }
  return (
    <ExpenseModal
      submitExpense={submitExpense}
      onClose={onClose}
      expense={{
        name: expense.name,
        amount: String(expense.amount),
        category: expense.category,
        date: expense.date.toLocaleDateString("en-CA"),
      }}
      type="edit"
    />
  );
}
