# Triage: ZF-7 Priority field for bookmarks

## Summary

Users need a bookmark priority of `high`, `medium`, or `low`, defaulting to `medium`, that can be changed on edit and displayed as a colored badge. Existing bookmarks must be backfilled to `medium`; bulk imports always use `medium`. Use standard UI coding conventions for colored badges.

## Evidence

- User request, Jira ZSF-7, and administrator answers: [CONTEXT.md](../context/CONTEXT.md). Direct Jira retrieval was unavailable in this environment; the full request and clarifications are present in context.
- Shared create/update contract: [shared/schemas/bookmark.schema.ts](../../shared/schemas/bookmark.schema.ts) and [shared/types/boomark.type.ts](../../shared/types/boomark.type.ts) currently contain only title, URL, description, and tags.
- Frontend create/edit form: [frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx](../../frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx); form state/edit reset: [frontend/src/pages/Dashboard/use-dashboard-controller.ts](../../frontend/src/pages/Dashboard/use-dashboard-controller.ts).
- Card display: [frontend/src/pages/Dashboard/BookmarkListItem.tsx](../../frontend/src/pages/Dashboard/BookmarkListItem.tsx).
- API models and mutations: [frontend/src/api/bookmark-api.ts](../../frontend/src/api/bookmark-api.ts).
- Backend create/update/list routes and SQL: [backend/src/routes/bookmark.routes.ts](../../backend/src/routes/bookmark.routes.ts), [backend/src/controllers/bookmark.controller.ts](../../backend/src/controllers/bookmark.controller.ts), [backend/src/services/bookmark.service.ts](../../backend/src/services/bookmark.service.ts), and [backend/src/repositories/bookmark.repository.ts](../../backend/src/repositories/bookmark.repository.ts).
- Persistence migration pattern: [backend/migrations/1790143939982_initial-schema.ts](../../backend/migrations/1790143939982_initial-schema.ts) and [backend/migrations/1790144222811_add-is-read-to-bookmarks.ts](../../backend/migrations/1790144222811_add-is-read-to-bookmarks.ts).
- Bulk import uses the shared create schema: [frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts](../../frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts). The administrator specified a Medium default for all imports, not a Priority spreadsheet column.
- Existing automated test coverage found: [frontend/tests/login-welcome.test.mjs](../../frontend/tests/login-welcome.test.mjs); no backend or bookmark tests were found.

## Complexity and risk

- **Complexity: M** — one new bookmark field requires coordinated changes across shared types/schema, frontend drawer/card/controller/API, backend validation/service/repository, and a database migration. It is not a new service or integration.
- **Risk: medium** — it changes shared bookmark behavior and the database contract for create/edit/list responses. No authentication, payment, or regulated-data risk is evident.

## Gaps

No blocking gaps remain. The administrator specified lowercase `high | medium | low`, backfill existing rows to `medium`, and assign `medium` to all bulk-imported bookmarks. Badge styling should follow standard UI conventions, using the ticket's red/yellow/green meanings and visible priority text.

## Recommendation

Set status to `done`; the request is ready for specification and implementation. Complexity is **M**, risk is **medium**, and `skipSpec` is **false**. Plan for create/edit/list responses, migration/backfill, bulk import defaults, shared-bookmark display, responsive layouts, and tests. The code graph tool was not available, so code paths were identified through repository search and direct file inspection.
