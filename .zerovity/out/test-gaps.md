# ZF-7 test-gap analysis

| Behavior | Existing test | Gap | Test to add |
|---|---|---|---|
| API validation, persistence, and response/readback for all priority levels | `backend/tests/bookmark-priority-integration.test.mjs` | Test is conditionally skipped; invalid update values and update readback are absent. | Against an explicitly isolated database, run valid create/update/read cases and invalid create/update requests; assert HTTP status and unchanged rows. |
| Existing-row migration backfill and database constraint | `backend/tests/bookmark-priority-migration.test.mjs`; conditional integration test | Builder-call mocks do not prove a backfill. Integration setup migrates and then deletes all bookmarks before inspection; no existing row is asserted as `medium`. | Seed a pre-migration bookmark, migrate, assert its value and schema constraints, then test rollback on the disposable database. |
| Database outage/error response and update rollback | `backend/tests/bookmark-priority-behavior.test.mjs` repository rejection mock | No API error response or persisted old value is checked; live database integration was skipped. | Force create/update writes to fail through the API and assert non-2xx plus no new or changed record. |
| Spreadsheet import persistence with an ignored Priority column | `frontend/tests/BulkBookmarkImportController.test.tsx`; integration bulk endpoint source | Frontend test confirms the request payload uses Medium; no spreadsheet-to-database round trip ran. | Import a sheet containing High/Low and assert persisted rows are Medium using the isolated database. |
| Create/edit submissions and responsive layout | `frontend/e2e/bookmark-priority.spec.ts` | Previous gap is closed: submitted create/edit payloads and 320 px viewport are now exercised. | No additional test required for this review. |
| Import endpoint failure UX | `frontend/tests/BulkBookmarkImportController.test.tsx` | Existing failure message and absence of success count are asserted. | No additional test required for this review. |

The PostgreSQL integration test was skipped in the local run because no disposable database target was configured. Its database-selection and cleanup guard must be corrected before enabling it.
