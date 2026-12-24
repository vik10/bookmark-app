# ZF-10 Test Gap Analysis

| Behavior | Existing test | Gap | Test to add |
|---|---|---|---|
| `/tutorials` route renders | None; no test runner configured | Removing or misrouting the route would not fail a test | Assert navigation to `/tutorials` renders `Tutorials` under `ProtectedLayout` |
| Exact welcome text appears once | Source assertion only | Text can be changed or duplicated while normal tests remain absent | Assert exactly one heading with `Welcome to Zerovity Factory vikasssss` |
| Message appears below shared header | Source inspection only | Swapping header/outlet order or moving the message outside the layout would pass no test | Render the protected layout and assert Header appears before the welcome heading in DOM order |
| Desktop/mobile visibility | Source assertion only | CSS regression could clip or overflow at both viewports | Add responsive rendering assertions or browser tests at 1440 x 900 and 390 x 844 |
| Login success/failure unchanged | No test touched | No executable regression guard exists for existing login behavior | Run existing login success/failure tests if a runner is added, or add a focused smoke test |
