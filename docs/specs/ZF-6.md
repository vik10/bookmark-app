# ZF-6 Add the exact welcome message to the login page
Status: Draft

## 1. Problem and outcome
People arriving at the login page must see the exact ZF-6 welcome text. The login page will show `Welcome to Zerovity Factory vikasssss` above the existing form and keep that text visible at desktop and mobile sizes without changing login behavior.

## 2. Scope
- In scope: replace the current login welcome text with the exact ZF-6 text; preserve the text above and outside the login form; preserve desktop and mobile visibility.
- Out of scope: authentication logic, login API behavior, routing, signup, backend changes, and unrelated page styling.

## 3. Requirements
- **R1.** The login page must display the exact text `Welcome to Zerovity Factory vikasssss`.
- **R2.** The welcome message must appear above and outside the existing login form.
- **R3.** The welcome message must remain visible and legible at desktop and mobile viewport sizes.
- **R4.** Existing login functionality must remain unchanged.
- **R5.** The frontend application must build successfully after the welcome-message change.

## 4. Acceptance criteria
- **AC1 (R1):** Given the login page is open at a 1440 x 900 desktop viewport, when the page renders, then the visible welcome text is exactly `Welcome to Zerovity Factory vikasssss`. Check: unit test plus manual browser check.
- **AC2 (R1):** Given the login page is open at a 390 x 844 mobile viewport, when the page renders, then the visible welcome text is exactly `Welcome to Zerovity Factory vikasssss`. Check: manual browser check.
- **AC3 (R2):** Given `Login.tsx` is rendered, when the DOM structure is inspected, then `.login-welcome` appears before `<form className="login-form">` and is not a child of the form. Check: unit test in `frontend/tests/login-welcome.test.mjs` plus browser DOM inspection.
- **AC4 (R2):** Given the login page is open, when the layout is viewed at 1440 x 900, then the welcome message is visually above the login form. Check: manual screenshot.
- **AC5 (R3):** Given a 1440 x 900 viewport, when the login page renders, then the full welcome message is visible without clipping or horizontal overflow. Check: manual screenshot.
- **AC6 (R3):** Given a 390 x 844 viewport, when the login page renders, then the full welcome message is visible without clipping or horizontal overflow and the login container remains within the mobile width. Check: manual screenshot.
- **AC7 (R4):** Given valid credentials accepted by the existing application, when the user submits the login form, then the existing login request occurs and the user is navigated to `/dashboard`. Check: manual login smoke test.
- **AC8 (R4):** Given a login request fails, when the user submits the login form, then the existing login error remains visible and navigation to `/dashboard` does not occur. Check: manual login smoke test.
- **AC9 (R5):** Given frontend dependencies are installed, when `npm --prefix frontend run build` is run, then `tsc -b` completes with no TypeScript errors. Check: build command.
- **AC10 (R5):** Given TypeScript succeeds, when `npm --prefix frontend run build` continues, then Vite completes the production build successfully. Check: build command.

## 5. Technical design
- Update `bookmark.json`'s `login_welcome_message` value to exactly `Welcome to Zerovity Factory vikasssss`.
- Preserve the existing `Typography` welcome heading in `frontend/src/pages/Login/Login.tsx` before the existing `<form>`. Do not alter the form handler, fields, validation, mutation, or `/dashboard` navigation.
- Preserve or adjust only `frontend/src/pages/Login/Login.scss` styles needed for responsive wrapping and no horizontal overflow; the existing `.login-welcome` heading and `.login-form` layout should remain separate.
- Update `frontend/tests/login-welcome.test.mjs` so it asserts the exact ZF-6 text and continues to verify that the welcome heading is outside and before the form.
- No data, API, route, or backend changes are required.

## 6. Risks and open points
- The request does not prescribe a visual font size or breakpoint. The implementation should preserve the existing login layout and validate readability at the representative sizes in AC5 and AC6.
- The current branch already contains a previous welcome-message implementation for ZF-3 using `Welcome to Zerovity Factory`. ZF-6 changes that value and must not change the underlying login behavior.
- No triage artifact was present in `.zerovity`; the supplied Jira ticket and `CONTEXT.md` provide the complete requirement.
- Code-graph tooling was unavailable as a graph command; the login component, stylesheet, message catalog, route, and existing welcome test were inspected directly.

## 7. Traceability
| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1, AC2 | Exact-value unit assertion and desktop/mobile browser checks |
| R2 | AC3, AC4 | DOM/unit assertion and desktop visual check |
| R3 | AC5, AC6 | Desktop and mobile screenshots |
| R4 | AC7, AC8 | Login success and failure smoke tests |
| R5 | AC9, AC10 | `npm --prefix frontend run build` |

## 8. Tasks
- `zf-6-welcome-copy`: Update the login welcome copy and responsive implementation while preserving login behavior (paths: `bookmark.json`, `frontend/src/pages/Login/Login.tsx`, `frontend/src/pages/Login/Login.scss`, `frontend/tests/login-welcome.test.mjs`)
