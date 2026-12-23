# ZF-6 Test Gaps

| Behavior | Existing test | Gap | Test to add |
|---|---|---|---|
| Exact welcome text | `frontend/tests/login-welcome.test.mjs` exact catalog assertion | Passes, but if the JSX stops rendering the catalog value, the test may still pass because source text is also only a string-position check | Render the Login component and assert the visible heading text |
| Welcome before and outside form | `frontend/tests/login-welcome.test.mjs` string-position assertions | It is a source-structure check, not a rendered DOM assertion | Render Login and assert heading and form positions, plus heading not contained by form |
| Desktop 1440x900 visibility | None | No viewport rendering assertion or screenshot | Run browser at 1440x900 and assert no clipping or horizontal overflow |
| Mobile 390x844 visibility | None | No viewport rendering assertion or screenshot | Run browser at 390x844 and assert no clipping or horizontal overflow |
| Login success navigation | None | Existing behavior is not mutation-tested | Submit valid credentials and assert `/dashboard` navigation |
| Login failure behavior | None | Existing error behavior is not mutation-tested | Submit a failing request and assert error visibility and no `/dashboard` navigation |
