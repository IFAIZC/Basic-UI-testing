# Basic UI Testing

Basic UI test automation project built with Playwright, using the Page Object Model (POM) pattern.

## Tech Stack
- Playwright (`@playwright/test`)
- Allure (test reporting)
- Node.js

## Project Structure
- `pages/` – Page Object classes (locators + actions for each page)
- `tests/` – Test cases
- `allure-results/` – Raw test result data used to generate the Allure report

## Setup
```bash
npm install
npx playwright install
```

## Running Tests
```bash
npx playwright test
```

## Viewing the Allure Report
```bash
npx allure generate allure-results --clean
npx allure open
```
