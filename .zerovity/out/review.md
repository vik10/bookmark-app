# ZF-6 Verification Review

## Summary

The exact welcome copy is present, rendered before and outside the login form, and the responsive styles constrain the container and allow wrapping. The revision added CSS/source assertions for viewport constraints and login branches, but those checks do not render the page at the required desktop/mobile sizes or exercise login success/failure. The earlier medium finding is only partially addressed; recommend **revise**.

## Findings

| Severity | File | Line | Finding | Fix |
|---|---|---:|---|---|
| Medium | `frontend/tests/login-welcome.test.mjs` | 36 | Viewport coverage checks stylesheet text, and login coverage checks source patterns rather than rendered output or submitted requests, so AC2/AC4–AC8 are not demonstrated by runtime behavior. | Add browser-level checks at 1440×900 and 390×844 for visible, unclipped text and form placement, plus success/failure login interaction checks; alternatively provide the specified manual browser evidence. |

## Criteria status

| Criterion | Status | Evidence |
|---|---|---|
| AC1 exact welcome text | Proven | Focused test asserts the exact catalog value and that the component uses it |
| AC2 exact mobile text | Partial | Exact value is asserted; no mobile browser render |
| AC3 welcome outside and before form | Proven in source | Focused test checks the expression occurs before and outside the form source range |
| AC4 visually above form | Partial | Component order and column layout support it; no browser visual check |
| AC5 desktop visibility/no overflow | Partial | CSS declarations are asserted; no 1440×900 render |
| AC6 mobile visibility/no overflow | Partial | Responsive CSS declarations are asserted; no 390×844 render |
| AC7 successful login navigation | Partial | Source assertions check the success branch; no login submission smoke test |
| AC8 failed login error/no navigation | Partial | Source assertions check the catch branch; no failed-request smoke test |
| AC9 TypeScript build | Proven | `npm --prefix frontend run build` passed |
| AC10 Vite production build | Proven | `npm --prefix frontend run build` passed |

## Validation

- `node --test frontend/tests/login-welcome.test.mjs` — passed (3 tests).
- `npm --prefix frontend run lint` — passed.
- `npm --prefix frontend run build` — passed (TypeScript and Vite).
- `pnpm test` — unavailable because `pnpm` is not installed; the root package also defines no `test` script.

**Recommendation: revise**
