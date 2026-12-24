# ZF-13 Angular Add a Good-evening message to the landing page
Status: Draft

## 1. Problem and outcome
Authenticated users on the landing-page experience need a clearly visible evening welcome in the application header. The header must present the fixed message “Good evening” alongside its existing application and account controls. Success means a reviewer can load the protected landing page and see the exact welcome message in the header.

## 2. Scope
### In scope
- Add a fixed Good-evening welcome message to the existing application header.
- Preserve the existing header brand, user name, and logout control.
- Use the repository's existing localized string convention for header text.

### Out of scope
- Automatic switching between morning, afternoon, and evening messages based on time.
- Adding the message to public pages or the login page.
- Adding or changing authentication behavior, API responses, or user-profile data.

## 3. Requirements
- R1: The authenticated landing page header must display the fixed text “Good evening”.
- R2: The welcome message must remain distinct from and must not remove the existing brand, user name, or logout control.
- R3: The welcome text must be defined with the repository's existing bookmark string configuration rather than duplicated as an unstructured inline display string.

## 4. Acceptance criteria
- AC1 (R1): Given an authenticated user opens the protected landing page, When the page header renders, Then the header contains text exactly matching “Good evening”. Check with a unit test or e2e test.
- AC2 (R1): Given the browser runs in a locale or at a time of day that is not evening, When the authenticated landing page header renders, Then it still contains text exactly matching “Good evening”. Check with a unit test.
- AC3 (R2): Given an authenticated user opens the protected landing page, When the header renders, Then “Good evening”, the existing brand value, the authenticated user's name when present, and the logout control remain visible. Check with an e2e test or screenshot.
- AC4 (R2): Given no user name is returned, When the authenticated header renders, Then “Good evening”, the existing brand value, and the logout control remain visible and no blank or placeholder user-name element is required. Check with a unit test.
- AC5 (R3): Given the repository bookmark string configuration is changed to a test value, When the header renders, Then the header displays that test value as the Good-evening message. Check with a unit test.
- AC6 (R3): Given the configured welcome string is present in `bookmark.json`, When the header source is inspected, Then `Header.tsx` reads the value through `bookmarkJson` and does not contain “Good evening” as a second inline display string. Check with a unit test.

## 5. Technical design
The protected layout renders `frontend/src/components/Header.tsx` for authenticated routes. The header currently uses `bookmarkJson` imported from the repository-root `bookmark.json` for the brand and logout label. Implement the welcome message by adding a string key for the exact value “Good evening” to `bookmark.json` and rendering that configured value in `frontend/src/components/Header.tsx`.

Keep the message in the header's existing right-side `Box` group, or an equivalent header layout that preserves the existing brand, optional user name, and logout button. Do not add time calculations or API calls. Header behavior should remain unchanged when authentication provides no user name.

## 6. Risks and open points
- No stated casing or punctuation beyond the work-item title: the spec fixes the visible value to “Good evening” for testability.
- No dynamic time-of-day behavior is required or inferred.
- No visual mockup, responsive breakpoint, or accessibility label is specified; implementation should follow existing Material UI header patterns.

## 7. Traceability
| Requirement | Acceptance criterion | Planned check |
|---|---|---|
| R1 | AC1, AC2 | `frontend/tests/` unit/e2e test and manual browser check |
| R2 | AC3, AC4 | Header unit test and protected landing-page screenshot |
| R3 | AC5, AC6 | Header unit test covering `bookmark.json` configuration and source usage |

## 8. Tasks
- `zf-13-header-welcome`: Add the configured Good-evening header message and focused tests (paths: `bookmark.json`, `frontend/src/components/Header.tsx`, `frontend/tests/`).
