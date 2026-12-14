# Expense Tracker

A personal expense tracker (helps the user track a 500 DH/week allowance). React + TypeScript + Vite. Vanilla-JS version lives on the `vanilla-ui` branch; active work is on `react`.

## Decisions already made
- Total expenses only — no budgets/charts/AI features in v1.
- No AI-generated logic; AI is only used to write CSS styling.
- Vite, not webpack.
- Currency/locale: `fr-MA` / MAD via `Intl.NumberFormat` (see `formatMoney` in `src/utils/utils.ts`).

## Architecture
- `src/core/types.ts` — `Expense`, `Category` (+ `CATEGORIES` const array), `SortOption`, `isCategory` type-predicate guard.
- `src/core/expenses.ts` — pure functions over `Expense[]`: `getTotal`, `createExpense`, `addExpense`, `deleteExpense`, `getExpense`, `editExpense`, `sortExpenses`. All return new arrays/objects (required for React state). Tested in `src/core/expenses.test.ts` (Vitest).
- `src/storage/storage.ts` — `saveExpenses`/`loadExpenses` via `localStorage`. `loadExpenses` must parse as `unknown`, `Array.isArray` check, rebuild `Date` objects (JSON strips them to strings), and filter with `isCategory`. **Not yet wired into `App.tsx`.**
- `src/App.tsx` — owns all state (`expenses`, modal open flags, `selectedItem`) and renders `Sidebar` + `Content`. Passes a single `CompProps` bag (`src/components/comp-types.ts`) down, plus some props directly.
- `src/components/Content.tsx` → `ExpensesOverview` (Total + Add button) and `ExpensesList` → `Item` (one row).
- `AddModal.tsx` / `EditModal.tsx` — controlled-input modals, currently take `expenses`/`setExpenses` directly and call `addExpense`/`editExpense` + `setExpenses` themselves.

## Known issues / in-progress work (check before trusting old status)
- Planned refactor (not yet done): modals should take `onAdd: (expense: Expense) => void` / an `onSave` callback instead of `expenses`/`setExpenses`, so `App.tsx` is the only place calling `addExpense`/`editExpense`. Currently they still take `expenses`+`setExpenses` directly.
- `ExpensesList.tsx` maps `expenses` to `<Item .../>` without a `key` prop on the `Item` element itself (the `key` is set lower, in `Item`'s own `<li key=...>`, which doesn't count for the list). This caused a duplicate-key warning before; it's back after the `Item` extraction.
- `EditModal.tsx` seeds the date input with `expense.date.toString()`, but `<input type="date">` needs `YYYY-MM-DD`. Needs a date-formatting helper.
- Delete button in `Item.tsx` has no `onClick` handler yet (just `data-id`).
- No sort dropdown wired up yet, even though `sortExpenses` exists and is tested.
- `formatMoney` exists in `utils.ts`; date formatting for `ExpensesList`/`Item` is still ad hoc (`toLocaleDateString("fr-MA")` inline) — was meant to become a shared helper.
- `createDOMElement` in `utils.ts` is a leftover from the vanilla-JS version; check if still needed.

## Still to do (from last session's plan)
1. Finish modal prop refactor (`onAdd`/`onSave` callbacks).
2. Delete/edit buttons fully wired; sort dropdown.
3. Wire `loadExpenses`/`saveExpenses` into `App.tsx` (load on mount, save on every `expenses` change).
4. Shared date-formatting helper + reuse `formatMoney`.
5. AI-written CSS pass.

## Working conventions
- Commit after each working piece.
- Before committing: `npx tsc --noEmit` and `npx vitest run` must both be clean.
- Core logic in `src/core/` stays framework-free and pure; don't let React concerns leak in there.
