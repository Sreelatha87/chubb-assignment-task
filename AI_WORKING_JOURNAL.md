# AI Working Journal

## Initial assessment

- **Accepted:** the README and architecture diagram as the system overview, then inspected the source because the assessment text referenced Angular but the repository is implemented in Next.js/React.
- **Challenged:** the Angular-specific deliverable wording. This repository has no Angular code, so I used the technologies actually present: Vitest/Testing Library and Playwright.
- **Override:** I prioritized domain rules and UI validation before infrastructure-heavy suites because defects there are easier to regress and do not require a running stack.

## Decisions

1. **Accepted the existing status-transition matrix.**
   - It is implemented consistently in the claims domain and frontend utility, so tests can establish a single behavioral specification.
2. **Found and fixed the BFF port mismatch.**
   - I verified the Docker Compose mapping is `8090:8090`, then changed the UI fallback and OpenAPI server URL from `8080` to `8090`.
   - I did not invent a fallback for the WireMock URL because it is explicitly configured for port `8080`.
3. **Selected unit/component tests over broad empty scaffolding.**
   - These tests verify meaningful rules and user-facing labels rather than asserting framework internals.
4. **Added Playwright smoke journeys instead of waiting for a full suite.**
   - They exercise real login and role routing only. Full claim submission is left for follow-up because it is more useful once the Docker stack is confirmed healthy.
5. **Did not commit unverified failing infrastructure tests.**
   - A test that merely depends on Docker without clean setup would produce environment noise rather than meaningful defects.
6. **Restored missing Maven wrapper metadata.**
   - This was not an application defect, but it would prevent both backend test suites from running consistently.
7. **Moved all frontend test code to JavaScript.**
   - Playwright uses JavaScript modules with shared page objects, role-based fixtures, and configurable demo users. Vitest tests, setup, and config now use `.js`/`.mjs`; backend JUnit tests remain Java as appropriate for the Java service.

## Verification plan

- Run frontend Vitest suite.
- Run Maven domain tests for Claims Service.
- Run Playwright only against a confirmed healthy Docker stack.
- Confirm Playwright discovers the JavaScript suite using `npx playwright test --list`.
