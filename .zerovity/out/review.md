# ZF-7 independent review

**Recommendation: revise.** The previously reported uncontrolled Priority Select is fixed with React Hook Form `Controller`; current component tests confirm the create default and edit value. The implementation covers the requested priority flow, but the added tests still do not prove the API/database acceptance criteria or create/edit submission behavior, and the responsive acceptance criterion at 320 px remains unchecked.

## Findings

| Severity | Location | Finding and fix |
|---|---|---|
| medium | `backend/tests/bookmark-priority-behavior.test.mjs:62` | The tests validate the schema and mock repository calls, but do not invoke API handlers, run the migration against PostgreSQL, or exercise database failure/rollback and importer failure cases required by AC1–AC12. Add route and migration integration tests against an approved disposable database plus importer behavior tests; do not use an existing database. |
| medium | `frontend/e2e/bookmark-priority.spec.ts:89` | The browser test checks initial labels/options, selects High, then cancels; it never asserts create/update request payloads or edits a bookmark, and its configured mobile viewport is 390 px rather than the spec's 320 px, without checking badge clipping. Submit create and edit flows and assert request bodies/state, then add 320 px form and card visibility/clipping assertions. |

## Criteria status

| Criteria | Status |
|---|---|
| AC1–AC4 | Schema accepts the three lowercase values and rejects invalid values; repository tests check parameter values. API response, HTTP 400/no-write, and database-unavailable outcomes were not tested. |
| AC5–AC6 | Migration helper tests assert non-null/default/check and rollback operations, but migration execution, backfill, and database constraint inspection were not tested. |
| AC7–AC9 | Create default and update repository parameters are covered at unit level; API read round-trip and database rejection/rollback are untested. |
| AC10–AC12 | Import code and bulk repository force Medium, but spreadsheet import persistence and import-endpoint failure handling are untested. |
| AC13 | Component test confirms Medium default and all three options. |
| AC14–AC16 | Component test confirms the edit value; browser test does not submit create/update requests or exercise the edit flow. |
| AC17–AC18 | Rendered component tests confirm visible priority text and accessible labels; semantic MUI colors are checked in the badge mapper. |
| AC19–AC20 | Playwright passed at 1440×900, 768×1024, and 390×844 and checks form page overflow; the required 320 px checks and explicit card badge clipping checks are absent. |

The prior high finding on the uncontrolled Select is closed. `npm test`, `npm run test:e2e`, both application lint commands, and both application builds passed. The required `pnpm test` could not run because `pnpm` is unavailable. No approved PostgreSQL test database was available, so no database operations were attempted.
