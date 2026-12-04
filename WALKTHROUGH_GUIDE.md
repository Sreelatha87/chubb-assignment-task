# QA Assessment Walkthrough Guide

Suggested total: **45 minutes** — 18-minute presentation, 12-minute Q&A, 10-minute next-steps discussion, and 5 minutes for your questions.

## Before the session

- Have the repository open and the frontend project terminal ready.
- If Docker is available in the presentation environment, start the Compose stack and run the Playwright suite beforehand. If not, do not imply that the browser journeys passed.
- Be ready to run the verified tests:

```powershell
cd demo-app\code\demo-app-ui
npm test

cd ..\claims-service
.\mvnw.cmd test
```

- Show Playwright discovery separately with `npx playwright test --list`. The three browser journeys are implemented, but were not executed in this environment because Docker and the live stack are unavailable.

## Presentation — 18 minutes

### 1. Context and source-code assessment — 3 minutes

**Say:** “The assessment prompt described Angular, but the supplied repository is a Next.js/React frontend with Spring Boot services. I based the test strategy on the actual code. The key system flow is browser → UI → BFF → Claims Service → PostgreSQL, with Keycloak for identity and Kafka/WebSocket for real-time updates.”

Point to [ARCHITECTURE.md](demo-app/ARCHITECTURE.md).

### 2. Risk prioritization — 3 minutes

**Say:** “I prioritized claim validation and status transitions because they affect financial decisions; authorization and claim ownership because of data exposure risk; and messaging because the direct Kafka and CDC paths cross several services.”

Explain that dashboard caching is a secondary concern: stale statistics are harmful to operations, but do not directly alter claims.

### 3. What was built — 5 minutes

Show:

- [TEST_STRATEGY.md](TEST_STRATEGY.md) for risks, scope, exclusions, and findings.
- [TEST_CASES.md](TEST_CASES.md) for each implemented case and its execution status.
- Frontend tests under `demo-app/code/demo-app-ui/src/features/`.
- Playwright E2E test and reusable page objects/fixtures under `demo-app/code/demo-app-ui/tests/`.
- Claims Service domain tests under `demo-app/code/claims-service/src/test/`.

**Say:** “The frontend unit/component tests are JavaScript and use Vitest with Testing Library. Playwright covers browser journeys. The Java service's domain tests use JUnit, which is the native language and framework for that layer.”

### 4. Demonstrate and report results — 4 minutes

Run `npm test` and show all 23 frontend tests passing. If appropriate, run `.\mvnw.cmd test` and show the 12 Claims Service tests passing (10 domain unit tests and 2 MockMvc API/security tests).

Then show `npx playwright test --list`. Be explicit: it discovers 3 tests, but discovery is not execution. Full execution needs a browser and the running UI, BFF, and auth services; Docker restrictions prevented that here.

### 5. Findings and trade-offs — 3 minutes

**Say:** “I found a configuration mismatch: the UI's default BFF URL and the OpenAPI server URL pointed to port 8080, while Docker Compose exposes the BFF on 8090. I corrected both. I also found missing Maven wrapper metadata, which prevented the wrapper from starting; I restored it so the service tests could run.”

Point out that live claim submission, authorization, database persistence, Kafka, CDC, and WebSocket integration remain unverified. Component coverage is intentionally small; the status badge is the current user-facing component test.

## Panel Q&A — 12 minutes

### “Why use both Vitest and Playwright?”

“Vitest gives fast, isolated feedback for validation and component behavior. Playwright exercises complete user flows in a browser. They complement each other; the Playwright cases still need a live stack to execute.”

### “Why didn't you test every endpoint or service?”

“The timebox favors high-risk business rules and a small set of user journeys. I left persistence, authorization integration, caching, Kafka/CDC, and load testing as explicit next steps rather than adding shallow tests I couldn't verify.”

### “Are the integration tests complete?”

“Partially. Two MockMvc tests run through the Claims HTTP route and Spring Security filter chain, with use cases mocked. Three Playwright smoke journeys are implemented and discoverable, but weren't run here. I would not claim full UI-to-backend, persistence, or messaging integration is verified until those run against a live environment and the complete claim flow is covered.”

### “What did AI contribute, and how did you verify it?”

“I used AI to accelerate source review, test scaffolding, and documentation. I checked the repository rather than trusting the prompt's Angular description, verified the BFF port against Compose, ran the frontend and backend suites, and recorded key decisions in [AI_WORKING_JOURNAL.md](AI_WORKING_JOURNAL.md).”

### “Why isn't everything in JavaScript?”

“All frontend test code is JavaScript. The Claims Service is Java, so its isolated domain tests are JUnit tests. Using JavaScript for those would turn them into service-level tests and lose direct isolation of the domain logic.”

## What I would do with more time — 10 minutes

1. **Run and stabilize Playwright against the live stack** in an authorized Docker or shared QA environment.
2. **Add a complete claim journey:** claimant login → submit a valid claim → verify it appears in the claimant's list and persists.
3. **Add authorization and ownership integration tests:** claimant cannot read another user's claim; admin-only operations reject claimants.
4. **Test admin status updates:** valid/invalid transitions, persisted status, dashboard refresh, and claimant-visible update.
5. **Exercise messaging and cache behavior:** Kafka/CDC event delivery, duplicate prevention, WebSocket reconnect, dashboard cache bypass and invalidation.
6. **Add performance and security checks** after stable functional coverage, with agreed targets and test data.

Keep the priority on observable risks and measurable outcomes, not simply increasing test count.

## Questions for the panel — 5 minutes

Choose a few:

- Which production incidents or customer journeys have the highest impact for this product?
- What environments and test data are available for reliable end-to-end and contract testing?
- How are Kafka/CDC delivery guarantees and duplicate events expected to behave?
- Which quality gates and test suites run in CI today?
- What would you expect a QA engineer to prioritize first when joining this team?

## Supporting material

- [Test strategy](TEST_STRATEGY.md)
- [Test case inventory and execution report](TEST_CASES.md)
- [AI working journal](AI_WORKING_JOURNAL.md)
- [Application architecture](demo-app/ARCHITECTURE.md)
