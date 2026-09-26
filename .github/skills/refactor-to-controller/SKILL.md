---
name: refactor-to-controller
description: "Refactor React and TypeScript frontend components by moving business logic, API calls, and all component state into a controller hook, leaving TSX focused on rendering. Use when asked to clean up, refactor, or separate UI from logic in a frontend component or feature."
argument-hint: "Frontend component or feature path to refactor"
user-invocable: true
---

# Refactor Frontend Logic to a Controller

## Goal

Refactor an existing React + TypeScript frontend component so its TSX contains presentation and rendering only. Move component-owned state, API calls, business logic, effects, handlers, form orchestration, navigation, and derived data into a colocated controller hook. Preserve the existing design and behavior unless the user requests a behavior change.

## When to Use

- The user asks to refactor, clean up, or separate a frontend component's logic.
- A `.tsx` file contains API calls, React state, effects, form logic, or nontrivial event handlers.
- The user asks to move logic into a controller or keep TSX markup-only.

## Procedure

1. **Inspect the feature locally.** Read the target TSX file, its controller/hooks, API definitions, types, nearby styles, and relevant tests. Read `.github/copilot-instructions.md` and follow existing naming and project conventions.
2. **Identify behavior to preserve.** Trace API query/mutation behavior, state transitions, form validation/submission, navigation, loading/error/empty states, and user interactions. State a brief hypothesis about the current flow before editing.
3. **Choose the owning controller.** Reuse a neighboring controller when present; otherwise create a colocated hook using the repo's established naming, such as `use-dashboard-controller.ts` or `useFeatureController.ts`.
4. **Move component-owned logic.** Place React state, effects, API hook usage, request orchestration, form setup/submission, business decisions, computed values, and event-handler implementations in the controller. The controller should return only the values and callbacks the view needs.
5. **Keep TSX presentational.** Have TSX call the controller and render its output. Avoid business logic in JSX. A minimal callback may remain to adapt a component-library event argument to a controller function; move decisions and side effects out of that callback.
6. **Separate static data and types when useful.** Put reusable option lists, defaults, mappings, and constants in a data/constants file. Put feature-specific types in a types file when it clarifies contracts. Do not create empty or ceremonial files.
7. **Preserve existing boundaries.** Keep endpoint definitions in the API layer and call them through existing hooks/services. Avoid duplicate state, unrelated refactors, new dependencies, or changes to visual design unless required by the requested behavior.
8. **Validate the changed slice.** Run the configured formatter on changed files if available, then run `npm --prefix frontend run lint`. For behavior or type-flow changes, run `npm --prefix frontend run build` or the narrowest relevant test/check available.
9. **Repair and recheck.** Fix issues introduced by the refactor and rerun the failed focused checks. Do not claim a check passed if unavailable or failing; identify unrelated pre-existing failures separately and preserve user edits.
10. **Summarize completion.** Name the logic moved, list changed files, report validation outcomes, and mention any small event adapters or presentation conditions intentionally left in TSX.

## Decision Rules

- If the target is already separated, make only the remaining necessary improvements and avoid rewriting working code for consistency alone.
- If state is used only by the UI, it still belongs in the controller under this workflow; the TSX should consume the resulting state and handlers.
- Keep static visual markup and straightforward display-only formatting in TSX unless it requires business decisions or reusable data mappings.
- If API behavior is owned by an existing RTK Query endpoint or service, do not duplicate the endpoint; invoke it from the controller.
- If behavior cannot be preserved confidently due to a missing dependency, type, or contract, inspect the nearest relevant call site or test before editing. Ask the user only when the unresolved choice changes expected product behavior.

## Completion Criteria

- No component-owned state, API calls, business logic, or substantive handler implementations remain in the target TSX.
- Existing interactions, accessibility, loading/error/empty states, and validation remain intact.
- Appropriate formatter, lint, and relevant build/test checks have been run, with outcomes reported accurately.
