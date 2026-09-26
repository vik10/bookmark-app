# Workspace Instructions

## Validation After Code Changes

These validation rules apply to all code changes in `frontend/`, `backend/`, and `shared/`. After making or editing code in either the frontend or backend, always run formatting and lint checks before considering the work complete.

1. Format every changed file with the repository's configured formatter, if one is available. If Prettier is configured, run it on the changed files. Do not format unrelated files.
2. Run ESLint for each changed application area:
   - Frontend changes: `npm --prefix frontend run lint`
   - Backend changes: `npm --prefix backend run lint`
   - Shared code changes: run both frontend and backend lint commands, since both applications consume shared code.
3. Fix formatting and lint errors caused by the change, then rerun the same checks. Continue until they pass or explain a concrete blocker.
4. When a required tool or script is not configured, do not claim that its check passed. State that it is unavailable and identify the missing configuration.
5. For changes that affect behavior, types, routes, or build output, also run the narrowest relevant test, typecheck, or build command available.
6. Preserve existing user changes. Do not revert unrelated edits to make checks pass; report unrelated failures separately.

## Frontend Structure

When creating frontend pages or features, follow the existing React and TypeScript conventions. Keep TSX focused on rendering. Put business logic, state orchestration, form handling, and API calls in a controller or hook; put reusable static options and constants in data/constants files; and keep feature-specific types in a types file when useful. Use the `fe-page-generator` agent for full page scaffolding when appropriate.
