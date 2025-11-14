# Numeo Playwright POM

This repository contains a Playwright automation framework for the public **SauceDemo** application, implemented using the **Page Object Model (POM)** pattern.

It demonstrates how I would bootstrap and structure a UI + API automation suite that is:

- Clean and maintainable.
- Easy to extend.
- CI/CD friendly.
- Suitable as a foundation for a growing team.

## Features

- Playwright Test with Page Object Model.
- Critical E2E flows (login, cart, logout).
- Negative tests (invalid credentials, locked-out user).
- Basic API health checks using Playwright's `request` fixture.
- Tagged suites: `@smoke`, `@regression`, `@negative`, `@api`.
- Rich reporting:
  - Playwright HTML report.
  - Allure reporter integration.
- GitHub Actions pipeline.

## Getting Started

Install dependencies:

```bash
npm install
npx playwright install
```

Run all tests:

```bash
npm test
```

Run in headed mode:

```bash
npm run test:headed
```

Run only smoke tests:

```bash
npm run test:smoke
```

Run only regression tests:

```bash
npm run test:regression
```

Run only API checks:

```bash
npm run test:api
```

Show the latest HTML report:

```bash
npm run report
```

> Note: Allure integration is configured at the Playwright reporter level.  
> Generating and serving full Allure HTML reports requires the Allure CLI to be installed in the environment if you wish to use it.

## Structure

See:

- `docs/architecture.md` – framework design and structure.
- `docs/strategy.md` – test and quality strategy.

These documents explain the reasoning behind the design and how the framework can evolve beyond the scope of this assessment.
