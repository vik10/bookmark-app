# ZF-10 Security Scan

## Changed-file tags

| File | Tags | Result |
|---|---|---|
| `frontend/src/core/router/Router.tsx` | route, auth layout caller | Reuses existing `ProtectedLayout`; no authorization implementation or change. |
| `frontend/src/core/router/ProtectedLayout.tsx` | authentication layout | Stray-semicolon fix only; no auth logic change. |
| `frontend/src/pages/Tutorials/Tutorials.tsx` | static output | Exact static text; no external input, secrets, or sensitive data. |
| `frontend/src/pages/Tutorials/Tutorials.test.tsx` | test only | No security surface. |
| `frontend/tests/browser/tutorials.spec.ts` | test only | Mocked auth response in test data only. |
| `frontend/package.json` | test dependencies | Test tooling additions only; no runtime dependencies or secret-bearing configuration. |

## Findings

No security-specific finding in the reviewed change.
