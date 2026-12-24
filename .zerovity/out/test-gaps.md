# ZF-10 Test Gap Analysis

| Behavior | Existing test | Gap | Test to add |
|---|---|---|---|
| Normal test suite runs | `npm test` | Vitest collects `frontend/tests/login-welcome.test.mjs`, causing suite collection to fail on `node:test` | Migrate the existing Node test to Vitest or configure Vitest to exclude it, then run both existing and Tutorials tests under one runner. |
| `/tutorials` route renders | Tutorials route test | Route and authentication wiring are exercised in jsdom | Keep the route test; add a real navigation check through the app router if Router configuration is not directly exercised. |
| Exact welcome text appears once | `Tutorials.test.tsx` exact text assertions | A mutation changing or duplicating text would fail | Current test is sufficient for this behavior. |
| Message appears below shared header | DOM-order test in `Tutorials.test.tsx` | A header/outlet reorder would fail | Current test is sufficient for DOM order. |
| Desktop/mobile visibility | `window.innerWidth` loop in `Tutorials.test.tsx` | The test does not measure layout, wrapping, clipping, or horizontal overflow at real viewport sizes | Add browser tests at 1440 x 900 and 390 x 844 that check heading bounding boxes, viewport overflow, and full text visibility. |
| Login success/failure unchanged | Direct Node login smoke test plus source review | The Node test checks text/form structure but not request success or failure navigation | Keep or add focused login tests for success navigation and failure error behavior. |
