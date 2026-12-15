import { type CompProps } from "./comp-types";
import ExpensesList from "./ExpensesList";
import ExpensesOverview from "./ExpensesOverview";

export default function Content({ props }: { props: CompProps }) {
  return (
    <div className="content">
      <ExpensesOverview props={props} />
      <ExpensesList
        expenses={props.expenses}
        setExpenses={props.setExpenses}
        setIsEditModalOpen={props.setIsEditModalOpen}
        setSelectedItem={props.setSelectedItem}
      />
    </div>
  );
}
