# Test & Quality Strategy – Numeo Playwright POM

This document describes how testing is approached for this small Playwright-based project, and how the same approach would scale in a larger product.

---

## 1. Objectives

- Validate the most critical user journeys of the SauceDemo application.
- Keep the automation **readable and maintainable** using Page Object Model (POM).
- Provide **fast feedback** locally and in CI.
- Demonstrate both **UI** and **API** automation capabilities.
- Reflect practices that I would apply as a Senior QA / SDET, while keeping the scope realistic.

---

## 2. What to Automate First

Given limited time, automation focuses on **high-value flows**:

- Successful login and basic cart actions.
- Logout mechanics and session handling.
- Negative login scenarios (invalid credentials, locked-out user).
- Basic health checks through API-level calls.

These are:

- **High frequency** – almost every user must log in and interact with products.
- **High impact** – if broken, the app is unusable.
- **Stable** – these flows don’t change often.

---

## 3. Test Types and Layers

In a full system, I think of testing in layers:

1. **Unit tests** (owned by developers)
   - Validate functions, business logic, and edge cases.
2. **API / integration tests**
   - Validate service contracts, error handling, and data behaviour.
3. **E2E / UI tests**
   - Validate key user journeys end-to-end.

This project focuses on **layers 2 and 3**:

- UI flows in `tests/e2e`.
- API health checks in `tests/api`.

The E2E tests are kept intentionally **small in number but high in value** to avoid flakiness and slow pipelines.

---

## 4. Suite Organisation & Tags

Suites are separated conceptually and with tags:

- **Smoke (`@smoke`)**
  - Valid login, add to cart, open cart, logout.
  - Runs quickly and can be wired to PR validation.

- **Regression (`@regression`)**
  - Multi-step flows like adding multiple items and removing one from the cart.
  - Intended for slightly longer runs (e.g., nightly or on main branch).

- **Negative (`@negative`)**
  - Invalid login.
  - Locked-out user.
  - Ensures robust error handling in auth flows.

- **API (`@api`)**
  - Health checks using the `APIRequestContext`.
  - Example of how API tests live alongside UI tests.

Examples of running specific subsets:

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test tests/api
```

---

## 5. Test Data & Environments

For this demo:

- Test data is simple and inline (e.g., `standard_user`, `locked_out_user`).
- The base URL is stable and configured globally in `playwright.config.js`.

In a production setting, I would:

- Externalise test data (JSON, fixtures, or factory methods).
- Parameterise environment URLs (dev/stage/prod) via environment variables or multiple projects in the config.
- Use API calls or database seeding for fast, deterministic setup/teardown.

---

## 6. Maintenance Practices

To keep the suite healthy:

- **Encapsulate selectors in POM classes** only.
- Keep test names descriptive and outcome-oriented.
- Avoid arbitrary sleeps; rely on Playwright’s auto-waiting and targeted waits.
- Treat flaky tests as high priority:
  - Investigate stability issues.
  - Fix the root cause or temporarily quarantine with clear tracking.

As the test base grows, I would also:

- Add linting + formatting to keep code style consistent.
- Set up code review rules so that test changes are reviewed like production code.
- Periodically revisit the POM structure to ensure it remains clean and not overgrown.

---

## 7. CI/CD Strategy

The CI workflow (`.github/workflows/ci.yml`) is designed to:

- Run on every push and pull request.
- Use the same commands developers use locally.
- Generate HTML and Allure-friendly results.

Potential scaling strategy:

- Run **`@smoke`** suite on every pull request for fast feedback.
- Run full **regression + negative + API** suites on:
  - Merges into main.
  - A nightly schedule.

Artifacts (traces, screenshots, reports) make debugging failures much faster, especially for distributed teams.

---

## 8. Reporting

The project uses:

- Playwright’s built-in **HTML report** for easy visualisation of runs.
- **Allure Playwright** integration so teams that rely on Allure can plug into existing dashboards.

In a larger setup, I would:

- Publish Allure reports to a central server.
- Track trends (pass rate, flakiness, duration).
- Use report data to guide refactoring and coverage decisions.

---

## 9. How This Scales

If this project were used as a starting point in a real organisation, I would:

- Incrementally add more POM classes and spec files as features are built.
- Add more sophisticated API workflows to `apiClient`.
- Introduce environment-specific configuration files.
- Extend CI pipelines with:
  - Browser matrices.
  - Scheduled runs.
  - Slack/Teams notifications.

The current implementation intentionally balances:

- A clear signal of **senior-level structure and thinking**.
- A realistic scope for a take-home assignment.
