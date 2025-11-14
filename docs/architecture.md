# Architecture Overview – Numeo Playwright POM

This repository contains a Playwright-based UI and API automation framework for the public **SauceDemo** web application.

The goal is to demonstrate how I would structure a **scalable, maintainable automation framework** as a Senior QA / SDET, while keeping the scope appropriate for a take-home assessment.

---

## Technology Stack

- **Playwright Test** for browser and API automation.
- **JavaScript (Node.js)** for framework code.
- **Page Object Model (POM)** for UI abstraction.
- **Allure** + Playwright HTML reporter for rich reporting.
- **GitHub Actions** for CI/CD integration.

---

## High-Level Layout

```text
Numeo-Playwright-POM/
├── core/                 # Reusable framework building blocks
│   ├── BasePage.js       # Shared page behaviours
│   └── apiClient.js      # Simple API client wrapper
│
├── pages/                # Page Object Model (POM) classes
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CartPage.js
│
├── tests/
│   ├── e2e/              # End-to-end UI flows
│   │   ├── saucedemo.smoke.spec.js
│   │   ├── saucedemo.regression.spec.js
│   │   └── saucedemo.negative.spec.js
│   └── api/              # API-level health checks / examples
│       └── saucedemo.api.spec.js
│
├── docs/
│   ├── architecture.md   # This document
│   └── strategy.md       # Test & quality strategy
│
├── .github/workflows/
│   └── ci.yml            # CI pipeline
│
├── playwright.config.js  # Global Playwright configuration
└── package.json          # Dependencies and NPM scripts
```

---

## Core Concepts

### 1. Page Object Model (POM)

Each page class:

- Encapsulates locators and user interactions.
- Hides DOM details from tests.
- Provides intent-revealing methods like `login`, `addFirstItemToCart`, `openCart`, `logout`.

This makes tests:

- Easier to read.
- Less brittle when the UI changes.
- Easier to extend as scope grows.

### 2. BasePage

`core/BasePage.js` contains shared functionality for all pages:

- Backed by a Playwright `page` instance.
- Common navigation helper: `goto(path)`.
- URL waiting helper: `waitForUrl()`.

If the product grows, this class can be extended with:

- Shared header/footer components.
- Common waits.
- Shared UI patterns.

### 3. API Client

`core/apiClient.js` wraps the Playwright `APIRequestContext`:

- Provides a `healthCheck` method as an example.
- Demonstrates how UI and API layers can coexist in the same repository.

In a real application, this would be extended for:

- Authenticated calls.
- Business endpoints (orders, users, dispatch, etc.).
- Contract tests and negative cases.

---

## Test Suites

### E2E / UI Suites (`tests/e2e`)

- **Smoke (`@smoke`)**  
  - Valid login and add item to cart.  
  - Login → open cart → logout.

- **Regression (`@regression`)**  
  - Add multiple items, open cart, remove one, and validate counts.

- **Negative (`@negative`)**  
  - Invalid credentials show an error.  
  - Locked-out user sees a specific error message.

These suites exercise the most important user journeys for this small demo app.

### API Suite (`tests/api`)

- Simple **health checks** using Playwright’s `request` fixture.
- Demonstrates that the root page is reachable and returns expected content.
- Included not because SauceDemo exposes a rich public API, but to show how I would structure API tests alongside UI tests.

---

## Configuration: `playwright.config.js`

Key points:

- `testDir: './tests'` so both E2E and API suites run through the same runner.
- Global `baseURL` for the app under test.
- `fullyParallel: true` to keep runs fast.
- `trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'` for debuggability.
- Reporters:
  - `list` for console output.
  - HTML report in `html-report/`.
  - Allure reporter for teams that use Allure dashboards.

---

## CI/CD: GitHub Actions

The workflow in `.github/workflows/ci.yml`:

1. Checks out the repository.
2. Installs Node.js and dependencies.
3. Installs Playwright browsers.
4. Runs the full Playwright suite.
5. Publishes reports as build artifacts (HTML + Allure results).

This mirrors how I would integrate the suite into a real CI/CD pipeline so that:

- Every push and PR are validated.
- Failures have enough artifacts to debug quickly.
- Test feedback is fast and repeatable.

---

## Extensibility

The framework is intentionally lightweight, but structured so that it can grow:

- New pages → new classes under `pages/`.
- New flows → additional spec files under `tests/e2e/`.
- More environments → extend the config or introduce env-specific files.
- Richer API layer → extend `apiClient` and add more specs in `tests/api/`.

The design focuses on balancing **clarity**, **senior-level structure**, and the **time constraints** of a take-home assessment.
