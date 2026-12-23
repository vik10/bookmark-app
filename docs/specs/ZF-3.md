# ZF-3 Add a welcome message to the login page
Status: Draft

## 1. Problem and outcome
People arriving at the login page need a clear welcome message identifying Zerovity Factory. The login page will show the requested message before the existing login form, legibly on desktop and mobile, without changing authentication behavior.

## 2. Scope
- In scope: show the exact welcome text above the login form; ensure it remains visible at desktop and mobile viewport sizes; preserve existing login behavior.
- Out of scope: changes to authentication, routing, signup, or other page content.

## 3. Requirements
- **R1.** The login page must display the exact text `Welcome to Zerovity Factory`.
- **R2.** The welcome message must appear above and outside the login form.
- **R3.** The welcome message must remain visible and legible on desktop and mobile.
- **R4.** Existing login functionality must remain unchanged.
- **R5.** The frontend application must build successfully.

## 4. Acceptance criteria
- **AC1 (R1):** Given the login page is open at a desktop viewport, when the page is rendered, then the visible welcome text is exactly `Welcome to Zerovity Factory`. Check: manual browser check.
- **AC2 (R1):** Given the login page is open at a mobile viewport, when the page is rendered, then the visible welcome text is exactly `Welcome to Zerovity Factory`. Check: manual browser check.
- **AC3 (R2):** Given the login page is rendered, when its document structure is inspected, then the welcome message precedes the login form and is not a child of that form. Check: browser DOM inspection.
- **AC4 (R2):** Given the login page is open, when its layout is viewed, then the welcome message is visually above the login form. Check: manual browser check.
- **AC5 (R3):** Given a 1440 × 900 viewport, when the login page is rendered, then the full welcome message is visible without clipping. Check: manual screenshot.
- **AC6 (R3):** Given a 390 × 844 viewport, when the login page is rendered, then the full welcome message is visible without clipping or horizontal overflow. Check: manual screenshot.
- **AC7 (R4):** Given valid credentials accepted by the existing application, when the user submits the login form, then the existing login request and post-login navigation to `/dashboard` still occur. Check: manual login smoke test.
- **AC8 (R4):** Given a login request fails, when the user submits the form, then the existing login error is still displayed and no successful-login navigation occurs. Check: manual login smoke test.
- **AC9 (R5):** Given the frontend dependencies are installed, when `npm --prefix frontend run build` runs, then the TypeScript project build completes successfully. Check: build command.
- **AC10 (R5):** Given the TypeScript project build succeeds, when `npm --prefix frontend run build` runs, then Vite completes the production build successfully. Check: build command.

## 5. Technical design
- Update `frontend/src/pages/Login/Login.tsx` to render a welcome heading before the existing `<form>`. Leave the form submission handler, fields, validation, API mutation, and navigation unchanged.
- Add the welcome copy to the existing `bookmark.json` message catalog and render it through the page's existing `bookmarkJson` import.
- Update `frontend/src/pages/Login/Login.scss` only as needed to keep the heading readable and unclipped on narrow screens.
- No data, API, or route changes are required. The frontend package provides a `build` script (`tsc -b && vite build`); it does not define a test script.

## 6. Risks and open points
- The request does not prescribe visual styling or breakpoint values. Validate the message at the representative desktop and mobile viewport sizes in AC5–AC6; avoid changing the existing form layout beyond what is needed to show the message.
- No triage artifact was present in `.zerovity`; the supplied ticket and context provide the scope and acceptance expectations.
- Code-graph tooling was not available in this workspace; the login component and its existing message-catalog usage were inspected directly.

## 7. Traceability

| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1, AC2 | Manual browser checks at desktop and mobile sizes |
| R2 | AC3, AC4 | Browser DOM inspection and visual check |
| R3 | AC5, AC6 | Screenshots at the specified viewport sizes |
| R4 | AC7, AC8 | Manual login smoke tests for successful and failed requests |
| R5 | AC9, AC10 | `npm --prefix frontend run build` |
