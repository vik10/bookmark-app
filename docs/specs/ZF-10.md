# ZF-10 Angular Add a welcome message to the landing page
Status: Draft

## 1. Problem and outcome
Authenticated visitors to the `/tutorials` landing page need to see a clear Zerovity Factory welcome message. The page will show the exact requested text immediately below the shared application header on desktop and mobile, while leaving authentication behavior unchanged.

## 2. Scope
- In scope: add the `/tutorials` route, add the welcome message to that page, place it below the shared header, and keep it visible across desktop and mobile layouts.
- Out of scope: changes to login or signup behavior, authentication rules, API endpoints, backend data, or content on other routes.

## 3. Requirements
- **R1.** The `/tutorials` route must display the exact text `Welcome to Zerovity Factory vikasssss`.
- **R2.** The welcome message must be positioned below the shared application header.
- **R3.** The welcome message must remain fully visible on desktop and mobile viewports.
- **R4.** Existing login functionality must remain unchanged.
- **R5.** The frontend application must build successfully.

## 4. Acceptance criteria
- **AC1 (R1):** Given an authenticated user opens `/tutorials` at a 1440 × 900 desktop viewport, when the page renders, then the page contains exactly one visible element with the text `Welcome to Zerovity Factory vikasssss`. Check: manual browser check.
- **AC2 (R1):** Given an authenticated user opens `/tutorials` at a 390 × 844 mobile viewport, when the page renders, then the page contains exactly one visible element with the text `Welcome to Zerovity Factory vikasssss`. Check: manual browser check.
- **AC3 (R2):** Given `/tutorials` is rendered, when the DOM is inspected, then the welcome element appears after the shared `<Header />` and before any page-specific content. Check: browser DOM inspection.
- **AC4 (R2):** Given `/tutorials` is rendered at a 1440 × 900 viewport, when the layout is viewed, then no header content appears visually below the welcome element. Check: manual browser check.
- **AC5 (R3):** Given a 1440 × 900 desktop viewport, when `/tutorials` renders, then the complete welcome text is visible without clipping or horizontal overflow. Check: manual screenshot.
- **AC6 (R3):** Given a 390 × 844 mobile viewport, when `/tutorials` renders, then the complete welcome text wraps if needed and remains visible without clipping or horizontal overflow. Check: manual screenshot.
- **AC7 (R4):** Given valid credentials accepted by the existing application, when the user submits the login form, then the existing login request and navigation to `/dashboard` remain unchanged. Check: manual login smoke test.
- **AC8 (R4):** Given invalid credentials or an existing login failure, when the user submits the login form, then the existing error behavior and no successful navigation remain unchanged. Check: manual login smoke test.
- **AC9 (R5):** Given frontend dependencies are installed, when `npm --prefix frontend run build` runs, then the TypeScript project build completes successfully. Check: build command.
- **AC10 (R5):** Given the TypeScript project build succeeds, when `npm --prefix frontend run build` runs, then Vite completes the production build successfully. Check: build command.

## 5. Technical design
- Add `frontend/src/pages/Tutorials/Tutorials.tsx` as the page component and export it from `frontend/src/pages/Tutorials/index.ts`; add `frontend/src/pages/index.ts` exports if needed. The component should render the exact static text in a dedicated heading or paragraph.
- Add `/tutorials` to `frontend/src/core/router/Router.tsx` as a child of `ProtectedLayout`, preserving the existing `/dashboard` and wildcard routes. This reuse places `components/Header` before the page outlet and avoids duplicating or changing header implementation.
- Add only page-layout styles needed to position the message below the header and prevent horizontal clipping on narrow viewports. Prefer responsive MUI layout or a small page stylesheet, consistent with existing frontend conventions.
- Store the copy in `bookmark.json` only if the implementation convention requires cataloged UI strings; otherwise render the exact ticket text directly in the Tutorials component. Do not alter existing login keys or login components.
- No API, data, authentication, or backend changes are required.

## 6. Risks and open points
- The ticket says "Angular," but the repository implementation is React/TypeScript with Vite and React Router. Implement in the existing React application; no Angular project or files should be added.
- No `/tutorials` page or route exists in the current branch. The route must be created rather than modifying an existing tutorials component.
- The route is specified as protected by placement under `ProtectedLayout` because that is the application's existing mechanism for routes that include the shared header. Unauthenticated behavior is not specified by the ticket; this spec does not change it.
- The exact desktop and mobile breakpoint styles are not prescribed. AC5 and AC6 use 1440 × 900 and 390 × 844 as representative checks.
- The repository has no test runner configured in `frontend/package.json`; validation for this UI behavior is therefore manual unless test tooling is added in a later implementation task.
- Code-graph tooling was not available in this workspace. Relevant route, layout, header, and login files were inspected directly.

## 7. Traceability

| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1, AC2 | Browser checks at desktop and mobile sizes |
| R2 | AC3, AC4 | DOM inspection and manual visual check |
| R3 | AC5, AC6 | Screenshots at 1440 × 900 and 390 × 844 |
| R4 | AC7, AC8 | Manual login success and failure smoke tests |
| R5 | AC9, AC10 | `npm --prefix frontend run build` |

## 8. Tasks (when BUILD is split)
- ZF-10-T1: Add the `/tutorials` route and welcome page (paths: `frontend/src/core/router/`, `frontend/src/pages/`, `bookmark.json`)
