import { SORTOPTIONS } from "../core/types";
import { capitalizeStatic } from "../utils/utils";
import type { SortOption } from "../core/types";
import { useState } from "react";

function ListSortOptions() {
  return SORTOPTIONS.map((opt) => (
    <option key={opt} value={opt} selected={opt === "highToLow"}>
      {capitalizeStatic(opt)}
    </option>
  ));
}

export default function ListMenu({
  sortExps,
}: {
  sortExps: (option: SortOption) => void;
}) {
  const [sortOption, setSortOption] = useState("highToLow");
  return (
    <div className="list-menu">
      <select
        name="sort-option"
        id="sort-option"
        onChange={(e) => setSortOption(e.target.value)}
      >
        {ListSortOptions()}
      </select>
      <button
        id="sort-expenses"
        onClick={() => sortExps(sortOption as SortOption)}
      >
        <p>Sort</p>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M5 3.5 2.5 6H4.25v6.5h1.5V6H7.5L5 3.5zm6 9 2.5-2.5h-1.75V3.5h-1.5V10H8.5L11 12.5z" />
        </svg>
      </button>
    </div>
  );
}
