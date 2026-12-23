# ZF-7 security review

## Finding

**Critical — test database targeting and cleanup** (`backend/tests/bookmark-priority-integration.test.mjs:9-35,140-145`). The opt-in checks only for a database name of `bookmark_test`. Although it reads `ZF7_TEST_DATABASE_URL`, the application pool uses separate `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_USER`, and `DATABASE_PASSWORD` values, so the test URL's server and credentials are not used. Once enabled, the test deletes all rows from `bookmark_tags`, `bookmark_shares`, `bookmarks`, `user_sessions`, and `users`, both before and after the scenario. A configured non-disposable server with that database name could therefore lose unrelated data. Use and validate an explicit disposable connection target, reject unverified targets, and scope cleanup to records created by the test in a `finally` block.

The feature's priority validation uses a lowercase enum; SQL values are parameterized; existing ownership checks remain server-side; and bulk creation overwrites supplied priority with Medium. No separate feature-code security issue was identified. The repository's earlier dependency-install report noted 19 vulnerabilities (12 moderate, 5 high, 2 critical); they are unrelated to this feature and were not automatically upgraded.
