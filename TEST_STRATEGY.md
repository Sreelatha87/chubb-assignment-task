# Test Strategy

## Application assessment

The application has three meaningful trust boundaries:

1. **Claims domain and authorization** — claim validation, ownership, and status transitions are the highest financial-risk logic.
2. **UI to BFF to claims integration** — JWT propagation, role authorization, DTO mapping, and proxy failures can expose one user's data or make a claim impossible to submit.
3. **Event and real-time delivery** — Kafka/CDC and WebSocket behavior is brittle because it spans PostgreSQL, Debezium, Kafka, BFF, and browser state.

I identified Redis and dashboard aggregation as secondary risk: stale cache values can make an admin see incorrect operational totals, but they do not directly corrupt the claims record.

## Priority and scope

### Implemented

- **Frontend component and schema tests:** status labels, status-transition UI rules, authentication validation, and claim boundary validation.
- **Frontend E2E smoke journeys (JavaScript):** claimant login/submission-route access, invalid login feedback, and admin login/admin route access. Page objects, reusable role-based fixtures, and test-user data keep setup shared.
- **Claims domain unit tests:** future dates, field limits, amount limits, status transitions, and domain-event generation.
- **Claims API/security integration slice:** MockMvc verifies unauthenticated requests are rejected and authenticated JWT subjects are passed into the claimant query. Use cases are mocked; this does not verify persistence or BFF integration.
- **Configuration defect coverage:** corrected and documented the BFF default from `8080` to `8090` in the UI and OpenAPI contract.

### Deliberately left out of this sprint

- Exhaustive browser coverage and visual snapshots.
- Full UI-to-BFF-to-Claims journeys, Keycloak/Testcontainers integration, CDC, Kafka, and WebSocket integration suites.
- Contract/Pact suites.
- Load testing.

These require a running Docker stack and more than the 2–3 hour target. They should be the next increment because Kafka/CDC, authorization, and cache behavior are the application's most failure-prone integration points.

## Issues found

### Confirmed

1. **BFF default port was incorrect in local mode**
   - The UI fallback and OpenAPI server URL used `http://localhost:8080`, but the BFF is exposed on `8090`.
   - Impact: local IDE runs could call the claims service instead of the BFF or fail.
   - Fix: changed both defaults to `8090`.
2. **Maven wrappers were incomplete**
   - Both `.mvn/wrapper/maven-wrapper.properties` files were missing.
   - Impact: `mvnw.cmd test` could not start Maven.
   - Fix: restored wrapper metadata for Maven 3.9.9.

### Requires runtime confirmation

1. **Event duplication in dual CDC/direct-Kafka mode** is explicitly warned by the README. Tests should assert exactly-once browser notifications before dual mode is used in production-like environments.
2. **Docker Compose health and startup timing** can allow UI/API requests before Keycloak, Kafka, or Debezium are ready.
3. **Token-refresh behavior** is complex and should be verified with expired, missing, and invalid refresh tokens.

## How to run

See [TEST_CASES.md](TEST_CASES.md) for the complete case-by-case inventory and execution status.

```bash
# Frontend unit/component tests
cd demo-app/code/demo-app-ui
npm install
npm test

# E2E against the running Docker stack
npx playwright install chromium
npm run test:e2e

# Claims domain unit tests
cd ../claims-service
./mvnw.cmd test
```

All frontend test code is JavaScript: Playwright config/specs/helpers use `.mjs`, and Vitest tests/setup use `.js`. Backend domain and MVC tests use Java/JUnit for the Java Claims Service.

## Recommended next tests

1. Testcontainers for PostgreSQL claim persistence and owner isolation.
2. Spring Security/Jwt integration tests for claimant and admin role boundaries.
3. BFF/claims provider contract tests and sample Kafka payload tests.
4. Playwright journeys for full claim submission and status update across two browser contexts.
5. Cache bypass/flush behavior and CDC exactly-once delivery.
