# ZF-7 CLONE - Enhance the existing Bookmark App by adding a new Priority field to each bookmark
Status: Draft

## 1. Problem and outcome
Bookmark users need to distinguish important items at a glance. Add a High, Medium, or Low priority to each bookmark, defaulting to Medium, with priority editable and visible on bookmark cards. Existing bookmarks and bulk-imported bookmarks must also have Medium priority.

## 2. Scope
**In scope**
- Add the priority field to bookmark validation, persistence, API responses, create/edit UI, and cards.
- Backfill existing records and default new records and all bulk imports to Medium.
- Keep the form and card usable on desktop and mobile.

**Out of scope**
- Filtering, sorting, or bulk editing by priority.
- Custom priority levels or user-configurable colors.

## 3. Requirements
**R1.** The bookmark API and shared contract must accept only lowercase `high`, `medium`, or `low` priorities and expose a bookmark's priority in list, detail, and update responses.

**R2.** A newly created bookmark without a supplied priority and every existing bookmark must have `medium` priority.

**R3.** Updating an owned bookmark must persist its selected priority and return the updated value.

**R4.** Bulk-imported bookmarks must always receive `medium` priority, regardless of any priority value included in an import file or bulk request.

**R5.** The create/edit bookmark form must provide a Priority dropdown with `🔴 High`, `🟡 Medium`, and `🟢 Low`; a new bookmark defaults to Medium, and editing shows the bookmark's current priority.

**R6.** Each bookmark card must display its priority as a colored badge with visible priority text; High is red, Medium is yellow/amber, and Low is green.

**R7.** The priority form control and card badge must remain usable and visible on desktop and mobile layouts.

## 4. Acceptance criteria
**AC1 (R1) — integration test.** Given a create request with `high`, `medium`, or `low`, when it succeeds, then the stored value and a subsequent list or detail response contain that same lowercase value.

**AC2 (R1) — integration test.** Given an update request with `high`, `medium`, or `low`, when it succeeds, then the update response contains the same lowercase value.

**AC3 (R1) — integration test.** Given a create or update request with `urgent`, `High`, an empty string, or `null` as priority, when the request is validated, then the API responds with HTTP 400 and does not change or create a bookmark.

**AC4 (R1) — integration test.** Given the database is unavailable during a priority create or update, when the request is submitted, then the API does not return a 2xx success response and no successful priority change is persisted.

**AC5 (R2) — migration integration test.** Given existing bookmarks, when the priority migration runs, then every existing row has priority `medium`.

**AC6 (R2) — migration integration test.** Given the priority migration has run, when the database schema is inspected, then priority is non-null, has default `medium`, and rejects values outside `high`, `medium`, and `low`.

**AC7 (R2) — API integration test.** Given a valid create request with no priority, when it succeeds, then a subsequent bookmark read returns `medium`.

**AC8 (R3) — API integration test.** Given an owned bookmark with priority `high`, when it is updated to `low`, then the update response and the next list/detail read return `low`.

**AC9 (R3) — repository integration test.** Given the database rejects an update, when a bookmark's priority is changed, then the request follows the existing API error path and the bookmark retains its previous priority.

**AC10 (R4) — import integration test.** Given a spreadsheet contains a Priority column with `high` or `low`, when its valid rows are imported, then every imported bookmark is stored with `medium`.

**AC11 (R4) — API integration test.** Given a bulk-create request contains priorities other than `medium` or omits priority, when it succeeds, then every created bookmark has `medium`.

**AC12 (R4) — import integration test.** Given the bulk-import endpoint is unavailable, when an import is submitted, then the importer shows its existing failure message and does not show a successful imported count.

**AC13 (R5) — component test.** Given the create form is opened, when the Priority dropdown is rendered, then its selected value is `Medium` and its only options are `🔴 High`, `🟡 Medium`, and `🟢 Low`.

**AC14 (R5) — end-to-end test.** Given the create form is open, when the user selects `🔴 High` and saves a valid bookmark, then the create request contains `high` and the saved bookmark displays `High`.

**AC15 (R5) — end-to-end test.** Given a bookmark with priority `low`, when its edit form opens, then `Low` is selected.

**AC16 (R5) — end-to-end test.** Given the edit form is open for a bookmark with priority `low`, when the user selects `🔴 High` and saves, then the update request contains `high` and the saved bookmark displays `High`.

**AC17 (R6) — component test.** Given bookmarks with priorities `high`, `medium`, and `low`, when their cards render, then each card shows matching visible text (`High`, `Medium`, or `Low`) with red, yellow/amber, or green badge styling, respectively.

**AC18 (R6) — accessibility check.** Given a screen reader reads a priority badge, when the badge is encountered, then its accessible text identifies the level as `High`, `Medium`, or `Low` without relying on color alone.

**AC19 (R7) — manual responsive check.**
1. Set the viewport to 320 px wide and open the create form; verify the Priority label and all three options can be read and selected without horizontal page overflow.
2. Repeat step 1 at 1440 px wide.

**AC20 (R7) — manual responsive check.**
1. At 320 px wide, view cards for all three priorities; verify each badge and its text are visible without clipping.
2. Repeat step 1 at 1440 px wide.

## 5. Technical design
- Extend `shared/schemas/bookmark.schema.ts` with a lowercase priority enum and a Medium default for create validation. Update the inferred/shared contract in `shared/types/boomark.type.ts`.
- Add a migration under `backend/migrations/` that adds a non-null text priority column with a Medium database default, backfills existing rows to `medium`, and constrains stored values to `high`, `medium`, or `low`. Its down migration removes the column.
- Carry priority through `backend/src/controllers/bookmark.controller.ts`, `backend/src/services/bookmark.service.ts`, and `backend/src/repositories/bookmark.repository.ts`: single create, update, bulk create, list/detail selects, and update response. Bulk creation must set Medium regardless of input. Database failures must continue through the existing error handling and must not produce a success-shaped result.
- Update `frontend/src/api/bookmark-api.ts`, `frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx`, `frontend/src/pages/Dashboard/use-dashboard-controller.ts`, and the `Dashboard.tsx` form props for the typed dropdown and create/edit form state. Update `frontend/src/pages/Dashboard/BookmarkListItem.tsx` to render the visible badge using the app's Material UI conventions and semantic error, warning, and success colors.
- Keep `frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts` assigning Medium; do not map a spreadsheet Priority column into the created bookmark payload. The backend bulk endpoint also enforces Medium.
- Add coverage for the schema/API/migration and form/card behavior, and configure the repository's required `pnpm test` command to run it. The repository currently has no test script; document any unavailable check rather than claim it passed.
- Deploy the database migration before application code that selects or writes the new column.

## 6. Risks and open points
- **Risk:** application queries will fail if deployed before the priority migration. Apply the migration before deploying the application change.
- No open product questions remain; the administrator specified lowercase API/database values, Medium backfill and import behavior, and standard red/yellow/green badge semantics with visible text.
- No ADR is needed: this is a localized field addition using the existing shared-schema, API, migration, and Material UI patterns.

## 7. Traceability
| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1–AC4 | `backend/tests/bookmark-priority.integration.test.ts` (new): allowed values, invalid values, and persistence failure |
| R2 | AC5–AC7 | `backend/tests/bookmark-priority.integration.test.ts` (new): migration/backfill and create default |
| R3 | AC8–AC9 | `backend/tests/bookmark-priority.integration.test.ts` (new): update/read round trip and failed update |
| R4 | AC10–AC12 | `backend/tests/bookmark-priority.integration.test.ts` (new): spreadsheet, bulk API, and endpoint failure |
| R5 | AC13–AC16 | `frontend/tests/bookmark-priority.test.mjs` (new) and end-to-end form test |
| R6 | AC17–AC18 | `frontend/tests/bookmark-priority.test.mjs` (new), component/accessibility check |
| R7 | AC19–AC20 | Manual responsive check at the listed viewport widths |
