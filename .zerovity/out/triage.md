# Triage: ZF-7 Priority field for bookmarks

## Summary

Users need to assign a bookmark importance value of High, Medium, or Low, with Medium as the default, and see/change that value from bookmark create/edit flows and cards. The Jira ticket provides the feature intent and no contradictory attachments or follow-up details; repository evidence confirms the change crosses shared validation/types, frontend drawer/cards/API, backend persistence/routes, and a database migration.

## Evidence

- User request and Jira ZSF-7: [CONTEXT.md](../context/CONTEXT.md); the linked Jira page could not be fetched because the environment has no interactive approval, but the context contains the complete ticket text.
- Shared create/update contract: [shared/schemas/bookmark.schema.ts](../../shared/schemas/bookmark.schema.ts) and [shared/types/boomark.type.ts](../../shared/types/boomark.type.ts) currently contain only title, URL, description, and tags.
- Frontend create/edit form: [frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx](../../frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx); form state/edit reset: [frontend/src/pages/Dashboard/use-dashboard-controller.ts](../../frontend/src/pages/Dashboard/use-dashboard-controller.ts).
- Card display: [frontend/src/pages/Dashboard/BookmarkListItem.tsx](../../frontend/src/pages/Dashboard/BookmarkListItem.tsx).
- API models and mutations: [frontend/src/api/bookmark-api.ts](../../frontend/src/api/bookmark-api.ts).
- Backend create/update/list routes and SQL: [backend/src/routes/bookmark.routes.ts](../../backend/src/routes/bookmark.routes.ts), [backend/src/controllers/bookmark.controller.ts](../../backend/src/controllers/bookmark.controller.ts), [backend/src/services/bookmark.service.ts](../../backend/src/services/bookmark.service.ts), and [backend/src/repositories/bookmark.repository.ts](../../backend/src/repositories/bookmark.repository.ts).
- Persistence migration pattern: [backend/migrations/1790143939982_initial-schema.ts](../../backend/migrations/1790143939982_initial-schema.ts) and [backend/migrations/1790144222811_add-is-read-to-bookmarks.ts](../../backend/migrations/1790144222811_add-is-read-to-bookmarks.ts).
- Bulk import uses the shared create schema: [frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts](../../frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts). No Priority import column or priority references currently exist.
- Existing automated test coverage found: [frontend/tests/login-welcome.test.mjs](../../frontend/tests/login-welcome.test.mjs); no backend or bookmark tests were found.

## Complexity and risk

- **Complexity: M** — one new bookmark field requires coordinated changes across shared types/schema, frontend drawer/card/controller/API, backend validation/service/repository, and a database migration. It is not a new service or integration.
- **Risk: medium** — it changes shared bookmark behavior and the database contract for create/edit/list responses. No authentication, payment, or regulated-data risk is evident.

## Gaps

1. Confirm the API/database casing and exact accepted values: `High | Medium | Low` versus `high | medium | low`.
2. Confirm whether existing bookmarks should be backfilled to Medium and whether bulk-imported bookmarks accept a Priority column or always receive the Medium default.
3. Confirm exact badge presentation values: the ticket identifies red/yellow/green semantics, but not the precise shades, accessible labels, or whether it should use MUI colors or literal emoji.

## Recommendation

Set status to `needs_input`. Produce no spec or production change until the three gaps are answered. A spec should account for create, edit, list/read, migration/backfill, bulk import, shared-bookmark behavior, desktop/mobile layout, and tests.
