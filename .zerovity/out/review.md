# ZF-7 independent review

**Recommendation: revise.** The earlier create/edit submission and 320 px responsive findings are fixed: Playwright now submits both flows, checks their priority payloads, and passes at 320, 390, 768, and 1440 px. However, the conditional PostgreSQL test can erase all rows from any configured database named `bookmark_test`, and the live migration/API criteria remain unverified in this environment.

## Findings

| Severity | Location | Finding and fix |
|---|---|---|
| critical | `backend/tests/bookmark-priority-integration.test.mjs:9-35,140-145` | The test opts in based only on the database name, ignores `ZF7_TEST_DATABASE_URL` when configuring the pool, and issues unqualified deletes from every row in five tables. Require and use an explicit disposable connection target, fail closed unless its identity is verified, and clean only test-owned records in a `finally` block. |
| medium | `backend/tests/bookmark-priority-integration.test.mjs:13,23-35,70-90` | PostgreSQL/API coverage was skipped; the migration test only asserts builder calls, while the integration test deletes existing rows after migration and does not test backfill, invalid update, database-error HTTP behavior, or update rollback/readback. Add isolated integration assertions for these ACs and run them against the approved disposable database. |

## Criteria status

| Criteria | Status |
|---|---|
| AC1–AC3 | Integration test source covers valid create/list and invalid create; it was skipped, and invalid updates are not covered. |
| AC4 | Repository mocks prove errors reject, but no API response/database persistence failure case ran. |
| AC5–AC6 | Migration helper assertions cover intended operations; no real backfill/constraint inspection ran, and the integration setup removes existing rows after applying the migration. |
| AC7 | Create-default schema test passes; API create/read integration source was skipped. |
| AC8–AC9 | Repository update parameter/error mocks pass; no post-update readback or persisted-state check after API/database failure ran. |
| AC10–AC12 | Import UI tests verify Medium payload and the existing failure message/no success count; bulk API persistence was skipped, and spreadsheet persistence itself is not exercised. |
| AC13 | Component test verifies the Medium default and exact three options. |
| AC14–AC16 | Playwright submits create and edit flows, checks `high` payloads, and verifies the existing `low` selection and updated badge. |
| AC17–AC18 | Component and badge-mapper tests verify visible labels, semantic colors, and accessible names. |
| AC19–AC20 | Playwright passes at 320×740 and 1440×900, checks form/card visibility and page overflow; the Low badge is explicitly bounded within the viewport. |

`npm test`, `npm run test:e2e`, both application lint commands, and both application builds passed. `npm test` skipped the PostgreSQL integration test because no disposable test database was configured. The required `pnpm test` was not run; recorded runner evidence says `pnpm` is unavailable. No database operations were attempted.
