const CATEGORIES = [
  "housing",
  "food",
  "transport",
  "health",
  "personal",
] as const; // To make it read-only
type Category = (typeof CATEGORIES)[number];

type Expense = {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: Date;
};

type SortOption = "highToLow" | "lowToHigh" | "newToOld" | "oldToNew";

export { CATEGORIES, type Category, type Expense, type SortOption };
