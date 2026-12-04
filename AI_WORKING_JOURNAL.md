# AI Working Journal

## Initial assessment

- **Accepted:** the README and architecture diagram as the system overview, then inspected the source because the assessment text referenced Angular but the repository is implemented in Next.js/React.
- **Challenged:** the Angular-specific deliverable wording. This repository has no Angular code, so I used the technologies actually present: Vitest/Testing Library and Playwright.
- **Override:** I prioritized domain rules and UI validation before infrastructure-heavy suites because defects there are easier to regress and do not require a running stack.

## Decisions

1. **Accepted the existing status-transition matrix.**
   - It is implemented consistently in the claims domain and frontend utility, so tests can establish a single behavioral specification. The tests cover each transition state and terminal behavior.
2. **Found and fixed the BFF port mismatch.**
   - I verified the Docker Compose mapping is `8090:8090`, then changed the UI fallback and OpenAPI server URL from `8080` to `8090`.
   - I did not invent a fallback for the WireMock URL because it is explicitly configured for port `8080`.
3. **Selected unit/component tests over broad empty scaffolding.**
   - These tests verify validation boundaries and an accessible user-facing status label rather than asserting framework internals.
4. **Added Playwright smoke journeys instead of waiting for a full suite.**
   - They cover invalid login feedback and claimant/admin navigation. I did not represent route navigation as a complete claim-to-database integration flow; full claim submission and status update are next steps.
5. **Did not commit unverified failing infrastructure tests.**
   - A test that merely depends on Docker without clean setup would produce environment noise rather than meaningful defects.
6. **Restored missing Maven wrapper metadata.**
   - This was not an application defect, but it would prevent both backend test suites from running consistently.
7. **Moved all frontend test code to JavaScript.**
   - Playwright uses JavaScript modules with shared page objects, role-based fixtures, and configurable demo users. Vitest tests, setup, and config now use `.js`/`.mjs`; backend JUnit tests remain Java as appropriate for the Java service.
8. **Kept the Playwright helpers proportional to current coverage.**
   - Used page objects, shared login fixtures, and centralized test users. Did not add a generic utility module because the current three journeys did not have repeated helper logic that justified one.
9. **Corrected the runner diagnosis after reproducing the user's command.**
   - The initial error discussion considered Vitest/Playwright runner confusion. Running `npx playwright test` from the UI project showed that Playwright discovers all three tests; execution stops because the Chromium headless executable is missing. Docker/full-stack services are also unavailable here.
10. **Added a Docker-free Claims API/security slice.**
    - MockMvc exercises the real Claims controller route and Spring Security chain: unauthenticated access returns 401, and a JWT subject is passed to the claimant query. Use cases are mocked, so this is not represented as a persistence or full-stack integration test.

## Verification plan

- Run frontend Vitest suite.
- Run all Claims Service domain and MVC API tests.
- Run Playwright only against a confirmed healthy Docker stack.
- Confirm Playwright discovers the JavaScript suite using `npx playwright test --list`.

## Test review and candidate sign-off

This is a decision summary, not a verbatim transcript of every prompt. AI-assisted implementation and passing results do **not** constitute the candidate's sign-off. Review each suite's assertions and expected behavior before submission; mark the checkboxes only after that review.

| Suite | Candidate review checklist | Execution evidence |
|---|---|---|
| Frontend Vitest (`src/features/**/*.test.js`) | [ ] I reviewed the validation boundaries, transition cases, and accessible status-badge assertions and agree they represent intended behavior. | 23 tests passed locally. |
| Claims Service domain JUnit (`src/test/java/.../ClaimTest.java`, `ClaimStatusTest.java`) | [ ] I reviewed claim validation, event assertions, and transition expectations and agree they represent intended domain behavior. | 10 tests passed locally. |
| Claims API/security MVC (`src/test/java/.../ClaimControllerWebMvcTest.java`) | [ ] I reviewed the 401 behavior and verified that JWT subject ownership is passed to the list use case; I understand downstream use cases are mocked. | 2 tests passed locally. |
| Playwright (`tests/e2e/claims.spec.mjs`) | [ ] I reviewed the login and role-navigation scenarios and understand they are smoke journeys, not full claim/backend integration coverage. | 3 tests discovered; execution blocked by missing browser and unavailable Docker/full stack. |

Candidate sign-off: **Pending candidate review**. Do not mark the suite signed off until each checklist item has been reviewed and the Playwright limitation has been disclosed.
