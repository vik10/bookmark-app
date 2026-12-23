# ZF-6 Evidence

| AC | Check | Result | Evidence |
|---|---|---|---|
| AC1 | Exact-value assertion | Passed | `frontend/tests/login-welcome.test.mjs` |
| AC2 | Mobile viewport rendering | Not verified | Test checks CSS source only; no browser render |
| AC3 | Welcome outside/before form | Source structure passed | `frontend/tests/login-welcome.test.mjs` |
| AC4 | Desktop visual position | Not verified | Component and column source order inspected; no browser check |
| AC5 | Desktop visibility/no overflow | Not verified at runtime | CSS declarations asserted only |
| AC6 | Mobile visibility/no overflow | Not verified at runtime | CSS declarations asserted only |
| AC7 | Successful login interaction | Not verified at runtime | Source branch assertions only |
| AC8 | Failed login interaction | Not verified at runtime | Source branch assertions only |
| AC9 | TypeScript build | Passed | `npm --prefix frontend run build` |
| AC10 | Vite production build | Passed | `npm --prefix frontend run build` |

## Checks run independently

- `node --test frontend/tests/login-welcome.test.mjs` — exit 0, 3 tests passed.
- `npm --prefix frontend run lint` — exit 0.
- `npm --prefix frontend run build` — exit 0.
- `pnpm test` — exit 127; `pnpm` is unavailable in this environment. The root package does not declare a test script.
