# ZF-10 Revision 2 Evidence

| AC | Check | Result | File |
|---|---|---|---|
| AC1, AC2 | Playwright asserts one exact visible heading at 1440 × 900 and 390 × 844 | Passed | `.zerovity/out/validation.log` |
| AC3, AC4 | Vitest and Playwright assert the shared header precedes the welcome page | Passed | `.zerovity/out/validation.log` |
| AC5, AC6 | Chromium asserts document width, heading bounds, vertical fit, and no internal clipping at both viewports | Passed | `.zerovity/out/validation.log` |
| Test discovery | Full frontend test command runs migrated login suite and Tutorials tests | Passed | `.zerovity/out/validation.log` |
| R5 | Frontend production build | Passed | `.zerovity/out/validation.log` |

## Revision fixes

- Migrated the login welcome test from `node:test` to Vitest so the full Vitest suite can collect it.
- Added a Playwright Chromium test running the real Router and shared Header, with actual viewport geometry assertions at the required sizes.
- The browser test found and verified the fix for horizontal overflow caused by page padding added outside a 100%-width content box.

## Test evidence

- Initial full-suite run failed while Vitest tried to bundle the `node:test` import.
- Initial browser geometry check found `document.documentElement.scrollWidth` of 1480 at a 1440-pixel viewport; box sizing was corrected and assertions now pass at both sizes.
- Final Vitest run: 2 files, 2 tests passed. Final Playwright run: 1 browser test passed.

## Revision diff

- 11 files changed, 247 insertions, 126 deletions.
- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/vite.config.ts`
- `frontend/playwright.config.ts`
- `frontend/src/pages/Tutorials/Tutorials.tsx`
- `frontend/src/pages/Tutorials/Tutorials.test.tsx`
- `frontend/tests/login-welcome.test.mjs`
- `frontend/tests/browser/tutorials.html`
- `frontend/tests/browser/tutorials.tsx`
- `frontend/tests/browser/tutorials.spec.ts`
- `.zerovity/out/result.json`
