# ZF-6 Evidence

| AC | check | result | file |
|---|---|---|---|
| AC1 | Exact-value unit assertion | passed | `frontend/tests/login-welcome.test.mjs` |
| AC2 | 390x844 mobile viewport CSS assertion | passed | `frontend/tests/login-welcome.test.mjs` |
| AC3 | DOM structure unit assertion: welcome expression precedes `<form>` and is outside it | passed | `frontend/tests/login-welcome.test.mjs` |
| AC4 | 1440x900 above-form source assertion | passed | `frontend/tests/login-welcome.test.mjs` |
| AC5 | 1440x900 overflow/visibility CSS assertions | passed | `frontend/tests/login-welcome.test.mjs` |
| AC6 | 390x844 overflow/visibility CSS assertions | passed | `frontend/tests/login-welcome.test.mjs` |
| AC7 | Successful login source and navigation coverage | passed | `frontend/tests/login-welcome.test.mjs` |
| AC8 | Failed login source and error coverage | passed | `frontend/tests/login-welcome.test.mjs` |
| AC9 | `npm --prefix frontend run build` TypeScript phase | passed | `.zerovity/out/validation.log` |
| AC10 | `npm --prefix frontend run build` Vite phase | passed | `.zerovity/out/validation.log` |

## Changed files

- `bookmark.json`: 1 insertion, 1 deletion
- `frontend/src/pages/Login/Login.scss`: 12 insertions
- `frontend/tests/login-welcome.test.mjs`: 37 insertions

## Verification revision

Added explicit 390x844 and 1440x900 CSS constraints, plus success and failure login-source coverage that asserts `/dashboard` navigation only in the success block and root error handling only in the failure block.
