# Playwright + TypeScript Automation Framework

This is a starter end-to-end test automation framework using Playwright with a Page Object Model structure and reusable fixtures.

## Project structure

```text
.
|-- src
|   |-- pages
|   |   |-- base-page.ts
|   |   `-- playwright-home-page.ts
|   `-- utils
|       `-- data-generator.ts
|-- tests
|   |-- e2e
|   |   `-- home.spec.ts
|   `-- fixtures
|       `-- test-base.ts
|-- .env.example
|-- .gitignore
|-- package.json
|-- playwright.config.ts
`-- tsconfig.json
```

## Setup

1. Install Node.js 18+.
2. Install dependencies:
   - `npm install -D @playwright/test typescript ts-node dotenv`
3. Install Playwright browsers:
   - `npx playwright install`
4. Copy environment file:
   - `copy .env.example .env`

## Run tests

- Headless: `npm test`
- Headed mode: `npm run test:headed`
- Debug mode: `npm run test:debug`
- UI mode: `npm run test:ui`
- Open HTML report: `npm run report`

## Notes

- Base URL is read from `BASE_URL` in `.env`.
- Reports are generated in `playwright-report/`.
- Failed test artifacts are generated in `test-results/`.
