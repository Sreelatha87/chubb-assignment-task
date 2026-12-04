# Test Case Inventory and Execution Report

This report lists the automated cases implemented for the assessment. “Passed” means the test ran successfully in this environment. “Not run” means the case was discovered by Playwright but needs the live application stack. Docker-independent suites were rerun on December 4, 2026.

## Summary

| Suite | Cases | Result |
|---|---:|---|
| Frontend Vitest unit/component | 23 | Passed |
| Claims Service JUnit domain unit | 10 | Passed |
| Claims Service MockMvc API/security integration | 2 | Passed |
| Playwright E2E | 3 | Not run — Docker/full stack unavailable |
| **Total** | **38** | **35 passed; 3 pending environment** |

The latest rerun passed all 12 Claims Service tests and all 23 frontend tests. Playwright discovered three journeys; they were not run because Docker Desktop and the full stack were unavailable.
Archived output: [Vitest JSON report](reports/vitest-report.json), [Claims domain JUnit summary](reports/claims-domain.txt), [status JUnit summary](reports/claim-status.txt), and [MockMvc API/security summary](reports/claims-api-security.txt).

## Frontend unit and component tests

### Claim status transitions — `src/features/admin/utils/claim-status-transitions.test.js`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| FE-STATUS-01 | Get transitions from `SUBMITTED` | Only `UNDER_REVIEW` and `REJECTED` are allowed | Passed |
| FE-STATUS-02 | Get transitions from `UNDER_REVIEW` | `APPROVED`, `REJECTED`, and `SUBMITTED` are allowed | Passed |
| FE-STATUS-03 | Get transitions from `APPROVED` | Only `CLOSED` is allowed | Passed |
| FE-STATUS-04 | Get transitions from `REJECTED` | Only `CLOSED` is allowed | Passed |
| FE-STATUS-05 | Get transitions from `CLOSED` | No transitions are allowed | Passed |
| FE-STATUS-06 | Compare transition statuses with labels | Every status has a readable label | Passed |
| FE-STATUS-07 | Query an unsupported status | Empty transition list is returned | Passed |

### Authentication validation — `src/features/auth/schemas/auth-schemas.test.js`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| FE-AUTH-01 | Signup with valid name, email, and password | Signup data passes validation | Passed |
| FE-AUTH-02 | Signup with empty name | Validation fails | Passed |
| FE-AUTH-03 | Signup with malformed email | Validation fails | Passed |
| FE-AUTH-04 | Signup with password shorter than eight characters | Validation fails | Passed |
| FE-AUTH-05 | Signup password has no uppercase letter | Validation fails | Passed |
| FE-AUTH-06 | Signup password has no number | Validation fails | Passed |
| FE-AUTH-07 | Login with empty email and password | Validation fails | Passed |

### Claim submission validation — `src/features/claims/schemas/claim-schemas.test.js`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| FE-CLAIM-01 | Submit step-one data with today's date, valid location, and maximum amount | Data passes validation | Passed |
| FE-CLAIM-02 | Incident date is tomorrow | Validation fails | Passed |
| FE-CLAIM-03 | Claim amount is `0` | Validation fails | Passed |
| FE-CLAIM-04 | Claim amount is negative | Validation fails | Passed |
| FE-CLAIM-05 | Claim amount exceeds `$1,000,000` | Validation fails | Passed |
| FE-CLAIM-06 | Location is shorter than five characters and description shorter than ten | Both validations fail | Passed |
| FE-CLAIM-07 | Complete claim has all required valid fields | Full claim schema accepts data | Passed |

### Claim status badge — `src/features/claims/components/claim-status-badge.test.js`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| FE-BADGE-01 | Render `UNDER_REVIEW` | Accessible status and visible label are “Under Review” | Passed |
| FE-BADGE-02 | Render unsupported status value | Component renders accessible “Unknown” label without crashing | Passed |

## Claims Service domain unit tests

### Claim lifecycle — `src/test/java/com/example/demo/domain/claim/ClaimTest.java`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| BE-CLAIM-01 | Create a valid claim for today | Status is `SUBMITTED`; amount is retained; one submitted event exists | Passed |
| BE-CLAIM-02 | Create claim with future incident date | `InvalidClaimException` identifies future date | Passed |
| BE-CLAIM-03 | Description is shorter than ten characters | `InvalidClaimException` is thrown | Passed |
| BE-CLAIM-04 | Location is shorter than five characters | `InvalidClaimException` is thrown | Passed |
| BE-CLAIM-05 | Amount is zero or greater than `$1,000,000` | `InvalidClaimException` is thrown | Passed |
| BE-CLAIM-06 | Move submitted claim to under review | Status updates and one status-change event is recorded | Passed |
| BE-CLAIM-07 | Move submitted claim directly to approved | `InvalidStatusTransitionException` is thrown | Passed |

### Claim status transition rules — `src/test/java/com/example/demo/domain/claim/ClaimStatusTest.java`

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| BE-STATUS-01 | Transition from `SUBMITTED` | Allows `UNDER_REVIEW` and `REJECTED`; disallows `APPROVED` and `CLOSED` | Passed |
| BE-STATUS-02 | Transition from `UNDER_REVIEW` | Allows `APPROVED`, `REJECTED`, and `SUBMITTED`; disallows `CLOSED` | Passed |
| BE-STATUS-03 | Transition from terminal statuses | `APPROVED` and `REJECTED` may close; `CLOSED` cannot reopen | Passed |

## Claims API and security integration tests

### Claims controller web slice — `src/test/java/com/example/demo/adapter/in/web/ClaimControllerWebMvcTest.java`

These MockMvc tests exercise the HTTP route and Spring Security filter chain without Docker. Application use cases are mocked, so these do not verify persistence or BFF integration.

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| API-CLAIMS-01 | Request claimant claims without a JWT | API returns `401 Unauthorized` | Passed |
| API-CLAIMS-02 | Request claimant claims with a JWT subject | API returns `200` and the use case receives that subject as the user ID | Passed |

## Playwright end-to-end cases

Specs use JavaScript page objects and shared role fixtures. Playwright discovered all three tests with `npx playwright test --list`. They were **not executed** because Docker and the full stack are unavailable in this environment.

| ID | Scenario | Expected result | Status |
|---|---|---|---|
| E2E-AUTH-01 | Submit invalid credentials on login page | Invalid-credentials alert is shown | Not run — requires live app and auth service |
| E2E-CLAIM-01 | Log in as claimant and open new-claim form | Claims page and new-claim form are visible at the expected routes | Not run — requires live app and auth service |
| E2E-ADMIN-01 | Log in as admin and open claims administration | Dashboard and claims-management page are visible at the expected routes | Not run — requires live app and auth service |

## Run commands

```powershell
# Frontend unit/component suite
cd demo-app\code\demo-app-ui
npm test

# E2E suite (requires Docker stack running)
npm run test:e2e

# Claims Service domain and MVC API suites
cd ..\claims-service
.\mvnw.cmd test
```
