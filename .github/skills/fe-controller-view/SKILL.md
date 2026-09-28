---
name: fe-controller-view
description: Creates or refactors React/TS components into the Controller/View pattern with a strict 250-line limit per file. TSX has pure markup, and controller hooks own logic/APIs.
argument-hint: "Component name to create, or path of component to refactor"
user-invocable: true
---

# Frontend Controller / View Architecture Skill

## Goal

Enforce separation of concerns between presentation and business logic for React + TypeScript components, and enforce a **hard limit of 250 lines per file**:

- **`[ComponentName].tsx`:** Presentational markup and UI layout only (HTML/JSX). Max 250 lines.
- **`[ComponentName].controller.ts`:** Custom hook owning all state, API calls (RTK Query/fetch), effects, derived values, validation, and event callbacks. Max 250 lines.

---

## When to Use

- Creating a new frontend component or feature.
- Refactoring an existing `.tsx` component containing business logic, state, or API calls.
- Any component or controller exceeding or approaching 250 lines of code.

---

## Strict 250-Line Limit & Auto-Refactoring Protocol

Every file generated or modified must stay **strictly under 250 lines**. Before concluding any task, count the lines of each modified file. If any file exceeds 250 lines, apply these refactoring rules immediately:

### If `.tsx` Exceeds 250 Lines:

1. **Split into Subcomponents:** Extract large UI sections (e.g. headers, item rows, tables, modals/drawers) into separate presentation components in the same feature folder (e.g., `BookmarkItem.tsx`, `BookmarkDrawer.tsx`).
2. **Pass Props or Sub-Controllers:** Pass only required render props down to the child components.
3. Keep the parent `[ComponentName].tsx` as a clean, high-level composition container under 250 lines.

### If `.controller.ts` Exceeds 250 Lines:

1. **Extract Custom Sub-Hooks:** Split logic into focused sub-hooks:
   - Form handling $\rightarrow$ `use[ComponentName]Form.ts`
   - Filter/Search/Pagination $\rightarrow$ `use[ComponentName]Filters.ts`
   - API Mutations/Queries $\rightarrow$ `use[ComponentName]Api.ts`
2. **Extract Static Config & Helpers:** Move option arrays, default values, form validation schemas, or mapping helpers into a colocated `[ComponentName].constants.ts` or `[ComponentName].utils.ts`.
3. **Compose in Main Controller:** The main controller simply composes these sub-hooks and exports the final clean object to the view, keeping each file under 250 lines.

---

## Standard Procedure

### 1. Planning & Analysis

- **Creating new:** Plan the view and controller side by side. If feature scope is large, pre-emptively split subcomponents to avoid breaking the 250-line limit.
- **Refactoring existing:** Inspect the target `.tsx`, identify logic to extract into `[ComponentName].controller.ts`, and check total line counts.

### 2. Implement the Controller (`[ComponentName].controller.ts`)

- Export a custom hook named `use[ComponentName]Controller`.
- House all React state (`useState`), side effects (`useEffect`), RTK Query hooks, derived calculations, and callbacks.
- Return only values and callbacks consumed by the view.
- Ensure total line count is $\le$ 250.

### 3. Implement the View (`[ComponentName].tsx`)

- Call `const { ... } = use[ComponentName]Controller();`.
- Render presentation markup only.
- **Forbidden in `.tsx`:** `useState`, `useEffect`, `useMemo`, `useCallback`, and direct API/mutation calls.
- Ensure total line count is $\le$ 250.

### 4. Mandatory Quality & Lint Checks

- Run Prettier to format all touched files.
- Run the linter:
  ```bash
  npm --prefix frontend run lint
  ```
