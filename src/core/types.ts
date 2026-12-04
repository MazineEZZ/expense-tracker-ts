type Category = "housing" | "food" | "transport" | "health" | "personal";

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: Date;
};

type SortOption = "highToLow" | "lowToHigh" | "newToOld" | "oldToNew";

export { type Category, type Expense, type SortOption };
