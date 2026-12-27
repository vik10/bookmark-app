# ZF-16 CLONE - Angular Add a Good-evening message to the landing page
Status: Draft

## 1. Problem and outcome
Authenticated users need a visible evening welcome in the application header on the protected landing page. The header will show the fixed text `Good evening` alongside the existing brand and account controls, regardless of time or locale.

## 2. Scope
- In scope: show the fixed welcome text in the authenticated application header; preserve the existing brand, optional user name, and logout control; use the repository's `bookmark.json` string convention.
- Out of scope: time-based or locale-based message selection; public and login pages; changes to authentication, API responses, or profile data.

## 3. Requirements
- **R1.** The header on authenticated landing-page routes must display the fixed text `Good evening`.
- **R2.** The header must continue to display the existing brand value.
- **R3.** The header must display the authenticated user's name when one is available and must not require a placeholder when none is available.
- **R4.** The header must continue to display the logout control.
- **R5.** The welcome text must come from the repository's `bookmark.json` string configuration through `bookmarkJson`, not from a duplicated inline display string.

## 4. Acceptance criteria
- **AC1 (R1):** Given an authenticated user opens `/dashboard`, when the protected header renders, then it visibly contains the exact text `Good evening`. Check: manual browser steps: 1. Run the app with its configured backend and sign in with a test account. 2. Open `/dashboard`. 3. Confirm the header contains `Good evening`.
- **AC2 (R1):** Given the browser's local time is not evening, when the authenticated header renders, then it still visibly contains the exact text `Good evening`. Check: manual steps: 1. Open `/dashboard` at a local time that is not evening. 2. Confirm the header contains `Good evening` and inspect `Header.tsx` to confirm it does not select text using the time.
- **AC3 (R1):** Given the browser uses a non-default locale, when the authenticated header renders, then it still visibly contains the exact text `Good evening`. Check: manual steps: 1. Set the browser locale to a non-default locale and open `/dashboard`. 2. Confirm the header contains `Good evening` and inspect `Header.tsx` to confirm it does not select text using the locale.
- **AC4 (R2):** Given `bookmark.json` contains the current brand value `My BookMark`, when the authenticated header renders, then `My BookMark` remains visible. Check: manual browser steps: 1. Sign in and open `/dashboard`. 2. Confirm `My BookMark` is visible in the header.
- **AC5 (R3):** Given the authenticated user name is `Asha Example`, when the header renders, then `Asha Example` remains visible. Check: manual browser steps: 1. Use a test account whose authenticated profile supplies `Asha Example`. 2. Open `/dashboard` and confirm the name appears in the header.
- **AC6 (R3):** Given the authenticated user has no name, when the header renders, then no blank or placeholder name is shown. Check: manual source-inspection steps: 1. Inspect the `userName` rendering condition in `Header.tsx`. 2. Confirm it renders no name element when `userName` is unset and has no fallback placeholder.
- **AC7 (R4):** Given an authenticated user opens `/dashboard`, when the header renders, then the existing logout button remains visible. Check: manual browser steps: 1. Sign in and open `/dashboard`. 2. Confirm the logout button is visible.
- **AC8 (R5):** Given the welcome value in `bookmark.json` is temporarily changed to `Test welcome`, when the authenticated header renders, then it displays `Test welcome` as the welcome message. Check: manual steps: 1. Temporarily change the configured welcome value to `Test welcome` and restart the frontend. 2. Open `/dashboard` while authenticated and confirm `Test welcome` appears in the header. 3. Restore the configured value to `Good evening`.
- **AC9 (R5):** Given `bookmark.json` contains the configured welcome value, when the header implementation is inspected, then `Header.tsx` renders that value through `bookmarkJson`. Check: manual source-inspection steps: 1. Locate the welcome key and value in `bookmark.json`. 2. Confirm `Header.tsx` renders the matching `bookmarkJson` property.
- **AC10 (R5):** Given `bookmark.json` contains `Good evening` as the configured welcome value, when `Header.tsx` is inspected, then it does not contain `Good evening` as a second inline display string. Check: manual source-inspection steps: 1. Search `Header.tsx` for `Good evening`. 2. Confirm the text is not duplicated there.

## 5. Technical design
- `frontend/src/core/router/ProtectedLayout.tsx` renders `Header` for authenticated routes; public and login routes remain unchanged.
- Add the welcome string to the root `bookmark.json` and render that property in `frontend/src/components/Header.tsx`, following its existing use of `bookmarkJson` for the brand and logout label.
- Keep the welcome in the existing right-side `Box` group or an equivalent Material UI layout. Preserve the existing optional `userName` conditional and logout handler; do not add time calculations, locale logic, or API calls.
- The frontend package currently defines build and lint scripts but no test script, and `frontend/tests/` has no test files. The criteria therefore specify reviewer-run browser and source checks; do not add test dependencies solely for this change.

## 6. Risks and open points
- No visual mockup, placement order, or responsive breakpoint is specified; follow the existing Material UI header layout without changing its established controls.
- The ticket calls the application Angular, but the repository implementation is React/TypeScript with Material UI; this spec targets the existing React header.
- No separate triage artifact is present in `.zerovity`; the supplied work-item details and `CONTEXT.md` define the scope.
- No architecture decision is required; the implementation follows the existing string configuration and header patterns.

## 7. Traceability

| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1, AC2, AC3 | Authenticated browser checks at non-evening time and non-default locale |
| R2 | AC4 | Authenticated browser check against `bookmark.json` brand value |
| R3 | AC5, AC6 | Browser check with a supplied name and source inspection with `userName` unset |
| R4 | AC7 | Authenticated browser check of the existing logout control and label |
| R5 | AC8, AC9, AC10 | Temporary config-value browser check and source inspection |

## 8. Tasks
- `header-welcome`: Add the configured Good-evening header message and verify it with focused checks (paths: `bookmark.json`, `frontend/src/components/Header.tsx`, `frontend/tests/`).
