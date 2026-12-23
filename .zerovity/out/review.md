# ZF-7 independent review

**Recommendation: revise.** The feature is broadly implemented, but the MUI priority dropdown is not bound to React Hook Form state, so the create default and edit selection are not reliably shown. The added tests inspect source text instead of exercising behavior, leaving the database/API and responsive acceptance criteria unproven.

## Findings

| Severity | Location | Finding and fix |
|---|---|---|
| high | `frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx:82` | `register("priority")` is spread onto an uncontrolled MUI `Select`; React Hook Form `reset()` does not set the Select's displayed value, so Medium/current priority is not reliably selected. Bind it with `Controller` (value/onChange) so create defaults and edit resets render correctly. |
| medium | `backend/tests/bookmark-priority.integration.test.mjs:7` | These “integration” tests only read source and match regexes; they do not prove API responses, validation, migration behavior, persistence, rollback, or import failures. Replace them with tests invoking the schema/routes/repository against a test database and assert the AC1–AC12 outcomes. |
| medium | `frontend/tests/bookmark-priority.test.mjs:7` | These tests only match source text and cannot catch broken form state or badge rendering; no responsive check was run. Add component/e2e assertions for create/edit selection, requests, accessible badge text/colors, plus checks at 320 px and 1440 px. |

## Criteria status

| Criteria | Status |
|---|---|
| AC1–AC4 | Code paths are present, but allowed/invalid values and database failure behavior are not exercised by tests. |
| AC5–AC6 | Migration defines a non-null `medium` default and allowed-value constraint; no migration execution/schema inspection test. |
| AC7–AC9 | Create/update code carries priority, but default/read round-trip and failed-update rollback are not exercised. |
| AC10–AC12 | Import and backend bulk paths force `medium`; spreadsheet behavior, endpoint failure handling, and actual persistence are not exercised. |
| AC13–AC16 | Options and controller defaults/edit values exist; no rendered form or request-level test, and the Select is not controlled by form state. |
| AC17–AC18 | Card code has visible labels, semantic colors, and an aria label; no rendered accessibility/component assertion. |
| AC19–AC20 | Responsive behavior at 320 px and 1440 px was not checked. |

`npm test` passed (8 tests), but the ZF-7 tests are source-text assertions. `pnpm test` could not run because `pnpm` is unavailable. Frontend/backend lint and builds could not be completed because dependencies/type definitions are missing in the environment.
