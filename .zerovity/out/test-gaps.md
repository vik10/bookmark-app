# ZF-6 Test Gap Review

| Behaviour | Existing test | Gap | Test to add |
|---|---|---|---|
| Exact welcome copy and source placement | `login page exposes the exact welcome message outside the form` | Useful source-level assertions, but not a rendered DOM check | Render the login route and assert the visible heading text, position, and that it is outside the form |
| Desktop and mobile visibility | `login welcome remains within desktop and mobile viewports` | Checks CSS source patterns only; it cannot detect computed-layout clipping, overflow, or an unexpected responsive interaction | At 1440×900 and 390×844, inspect the rendered welcome element and container bounds, text visibility, and horizontal overflow |
| Login success navigation | `login request and navigation behavior remains unchanged` | Regex checks source text but do not submit the form or verify the request and navigation | Submit valid credentials with the API response stubbed and assert the request and `/dashboard` navigation |
| Login failure behavior | `login request and navigation behavior remains unchanged` | Regex checks source text but do not exercise the error response or rendered error state | Submit credentials with a rejected API response and assert the error is visible and `/dashboard` is not reached |

The focused tests pass, but the added viewport and login assertions do not fully close the earlier runtime-evidence finding.
