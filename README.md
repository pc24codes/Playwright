# SauceDemo UI Test Automation

A JavaScript UI automation framework for [SauceDemo](https://www.saucedemo.com/), built with Playwright Test and the Page Object Model (POM). It covers authentication, inventory, and shopping cart workflows with reusable page actions, shared JSON test data, and automated GitHub Actions execution.

## Technologies

- JavaScript, Node.js, and npm
- Playwright Test (`@playwright/test` declared as `^1.65.1`)
- Chromium, Firefox, and WebKit browser projects
- GitHub Actions for continuous integration
- Playwright line and HTML reporters

## Architecture and Folder Structure

Test specifications define workflows and assertions. Page objects encapsulate locators and reusable interactions; login credentials are stored separately in JSON. Login and logout hooks support inventory and cart tests.

```text
.
├── .github/workflows/playwright.yml  # CI test execution and report upload
├── logindata/loginData.json          # SauceDemo test accounts
├── pageObjects/
│   ├── login.js                     # Login and logout actions
│   ├── InventoryPage.js             # Product selection and cart controls
│   ├── CartPage.js                  # Item validation and removal
│   └── checkOutPage.js              # Checkout locator scaffold
├── tests/
│   ├── LoginTests/login.spec.js
│   ├── InventoryTests/inventory.spec.js
│   ├── CartTests/cart.spec.js
│   └── CheckOut/checkout.spec.js     # Setup scaffold; no test cases yet
├── playwright.config.js             # Browsers, execution, and artifacts
├── package.json
└── package-lock.json
```

## Automated Scenarios

Seven test cases are implemented, each configured to run across all three browser projects:

| Area | Coverage |
| --- | --- |
| Login (2) | Standard-user login and logout; locked-out user error message |
| Inventory (2) | Add one product or all six products; verify cart badge, cart details, and available cart controls |
| Cart (3) | Add, validate, and remove a product; validate multiple products and remaining items after removal; preserve cart contents when continuing shopping |

Cart checks include product names, prices, and quantities. Checkout currently contains scaffolding only and is not included in automated scenario coverage.

## Installation and Execution

Prerequisites: Node.js with npm and network access to SauceDemo. CI uses the Node.js LTS release.

From the project root:

```bash
npm ci
npx playwright install --with-deps

# Run all tests across Chromium, Firefox, and WebKit
npx playwright test

# Run one browser project
npx playwright test --project=chromium

# Run a specific suite
npx playwright test tests/CartTests/cart.spec.js

# Run with visible browser windows
npx playwright test --headed

# Open Playwright's interactive test UI
npx playwright test --ui
```

Tests are configured for full parallel execution, a 30-second test timeout, and a 10-minute overall timeout. Local runs have no retries; CI allows one retry and rejects focused tests (`test.only`).

## Reporting and Screenshots

- **Console:** line reporter for execution progress.
- **HTML:** results and attachments in `playwright-report/`.
- **Screenshots and videos:** enabled for every test, with artifacts in `test-results/`.
- **Traces:** captured on the first retry. Local runs require retries to be enabled to produce these traces.

```bash
npx playwright show-report
```

Generated reports and test results are excluded from Git through `.gitignore`.

## GitHub Actions CI/CD Integration

The workflow in [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) implements continuous integration:

- Runs on pushes and pull requests targeting `main` or `master`, and supports manual dispatch.
- Uses Ubuntu with Node.js LTS, installs dependencies with `npm ci`, and installs Playwright browsers with system dependencies.
- Executes all browser projects with three workers and line/HTML reporting. The workflow overrides the configuration's two-worker CI default.
- Uploads `playwright-report/` as a downloadable artifact after non-cancelled runs, including failed runs, with five-day retention.

The workflow runs automated tests and publishes report artifacts; it has no deployment stage.
