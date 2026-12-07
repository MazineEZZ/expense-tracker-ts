import { saveExpenses, loadExpenses } from "./storage/storage";
import { createExpense } from "./core/expenses";

saveExpenses([createExpense("Lunch", 20, "food", new Date())]);
const loaded = loadExpenses();
console.log(loaded);
console.log(typeof loaded[0].category); // what do you expect?
