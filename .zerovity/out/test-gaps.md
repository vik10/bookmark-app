# ZF-10 Test Gap Analysis

| Behavior | Existing test | Gap | Recommendation |
|---|---|---|---|
| Exact welcome text | Vitest exact-text assertion and Playwright exact heading assertion | No remaining gap for this behavior. | None. |
| Below shared header | Vitest DOM-order assertion and browser header/heading geometry | No remaining gap for this behavior. | None. |
| Desktop/mobile visibility | Playwright test at 1440 x 900 and 390 x 844 | No remaining gap for viewport overflow or clipping. | None. |
| Login success/failure | Login code is unchanged; existing login welcome static test remains | No behavioral login test proves success and failure navigation, but login code is outside this diff. | Add focused login success/failure tests in a future auth test task if stronger auth regression coverage is required. |
