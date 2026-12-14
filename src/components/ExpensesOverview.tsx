import type { CompProps } from "./comp-types";
import Total from "./Total";

export default function ExpensesOverview({ props }: { props: CompProps }) {
  return (
    <div className="overview">
      <Total expenses={props.expenses} />
      <button
        id="open-modal"
        className="add-expense"
        onClick={() => props.setIsAddModalOpen(true)}
      >
        Add Expense
      </button>
    </div>
  );
}
