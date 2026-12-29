# QX7 Playwright Automation

Playwright automation framework for QX7, built with TypeScript and Playwright Test.

This repository provides a reusable foundation for automated testing, including centralized environment configuration, reusable authentication, and organized test scripts.

> **New to the project?** Follow the [Installation Guide](INSTALL.md) to set up your development environment.

## Project Structure

```text
qx7-playwright/
│
├── helpers/
│   ├── auth.ts
│   └── config.ts
│
├── tests/
│   ├── init.spec.ts
│   └── tickets/
│       └── QX7-XXXXX.spec.ts
│
├── .env
├── .env.example
├── .gitignore
├── .nvmrc
│
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
│
├── README.md
└── INSTALL.md
```

## Folder and File Descriptions

| File / Folder          | Purpose                                                  |
| ---------------------- | -------------------------------------------------------- |
| `helpers/`             | Contains reusable functions and configuration.           |
| `helpers/auth.ts`      | Handles application authentication.                      |
| `helpers/config.ts`    | Centralizes environment variables and configuration.     |
| `tests/`               | Contains Playwright test scripts.                        |
| `tests/tickets/`       | Contains individual ticket automation scripts.           |
| `.env`                 | Stores local environment variables and credentials.      |
| `.env.example`         | Provides an environment configuration template.          |
| `.gitignore`           | Excludes sensitive and generated files from Git.         |
| `.nvmrc`               | Specifies the Node.js version used by the project.       |
| `package.json`         | Defines project metadata, dependencies, and npm scripts. |
| `package-lock.json`    | Locks dependency versions for consistent installations.  |
| `playwright.config.ts` | Defines Playwright test execution settings.              |
| `tsconfig.json`        | Defines TypeScript compiler settings.                    |
| `README.md`            | Project documentation and usage guide.                   |
| `INSTALL.md`           | Installation and setup instructions.                     |

## Technology Stack

| Technology      | Version / Purpose               |
| --------------- | ------------------------------- |
| Node.js         | 22                              |
| npm             | Node.js package manager         |
| Playwright Test | 1.66.1                          |
| TypeScript      | Test development                |
| dotenv          | Environment variable management |
| Chromium        | Primary browser                 |

## Configuration

### Environment Variables

The project uses `.env` to store application settings and authentication credentials.

Example `.env` configuration:

```env
# Application

QX7_BASE_URL=http://qx7.test/

# Authentication

QX7_EMAIL=
QX7_PASSWORD=

# Test Data

QX7_USER_ID=

# Browser

QX7_BROWSER=chromium
```

**Important:**

- Never commit your actual `.env` file.
- Use `.env.example` as the template for environment configuration.
- Keep the variable names consistent across both files.

### Centralized Configuration

Environment variables are managed through `helpers/config.ts`.

```typescript
import dotenv from "dotenv";

dotenv.config({ quiet: true });

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const config = {
  // Application
  baseURL: process.env.QX7_BASE_URL || "http://qx7.test/",

  // Authentication
  loginEmail: getRequiredEnv("QX7_EMAIL"),
  loginPassword: getRequiredEnv("QX7_PASSWORD"),

  // Test Data
  userId: getRequiredEnv("QX7_USER_ID"),

  // Browser
  browser: process.env.QX7_BROWSER || "chromium",
};
```

This allows test scripts and helper functions to access configuration through a single source.

**Example:**

```typescript
import { config } from "../helpers/config";

console.log(config.baseURL);
console.log(config.userId);
```

## Authentication Helper

The reusable authentication function is located in `helpers/auth.ts`.

```typescript
import { Page, expect } from "@playwright/test";
import { config } from "./config";

export async function login(page: Page): Promise<void> {
  await page.goto("/login");

  await page.locator('input[name="email"]').fill(config.loginEmail);
  await page.locator('input[name="password"]').fill(config.loginPassword);

  await page.locator('button[type="submit"]').click();

  const dashboardUrl = new URL("/admin", config.baseURL).toString();

  await expect(page).toHaveURL(dashboardUrl);

  console.log("Successfully logged in!");
}
```

### Using the Authentication Helper

Import `login` into your test scripts:

```typescript
import { test } from "@playwright/test";
import { login } from "../helpers/auth";

test("Verify authentication", async ({ page }) => {
  await login(page);
});
```

This avoids repeating login steps in individual test scripts.

## Playwright Configuration

The main configuration is defined in `playwright.config.ts`.

### Current Settings

| Setting         | Configuration        | Purpose                                 |
| --------------- | -------------------- | --------------------------------------- |
| `testDir`       | `./tests`            | Test directory                          |
| `fullyParallel` | `true`               | Enables parallel test execution         |
| `forbidOnly`    | CI-dependent         | Prevents accidental focused tests in CI |
| `retries`       | 2 in CI, otherwise 0 | Retry behavior                          |
| `workers`       | 1 in CI              | Controls parallel workers               |
| `reporter`      | `html`               | Generates HTML reports                  |
| `baseURL`       | QX7 URL              | Default application URL                 |
| `screenshot`    | `only-on-failure`    | Captures screenshots on failure         |
| `trace`         | `on-first-retry`     | Records traces on retry                 |

The initial browser project is Chromium.

## Available Commands

The following npm scripts are configured in `package.json`.

| Command               | Description                            |
| --------------------- | -------------------------------------- |
| `npm test`            | Runs all tests in headless mode.       |
| `npm run test:headed` | Runs all tests with a visible browser. |
| `npm run test:ui`     | Opens Playwright UI mode.              |
| `npm run report`      | Opens the HTML test report.            |

### Running Specific Tests

Individual test files can be executed using the Playwright CLI.

**Run a specific test:**

```bash
npx playwright test tests/init.spec.ts
```

**Run a specific test with a visible browser:**

```bash
npx playwright test tests/init.spec.ts --headed
```

**Run a specific ticket:**

```bash
npx playwright test tests/tickets/QX7-XXXXX.spec.ts --headed
```

**Run all ticket tests:**

```bash
npx playwright test tests/tickets/
```

**Run a specific test by its test title:**

```bash
npx playwright test -g "Verify authentication"
```

## Test Organization

Test scripts are organized according to their purpose.

### Initialization Tests

Located in:

```text
tests/init.spec.ts
```

Used to verify the Playwright setup and authentication.

### Ticket Tests

Located in:

```text
tests/tickets/
```

Each ticket should have its own test file.

**Naming convention:**

```text
QX7-XXXXX.spec.ts
```

**Example:**

```text
tests/
└── tickets/
    ├── QX7-XXXXX.spec.ts
    ├── QX7-XXXXX.spec.ts
    └── QX7-XXXXX.spec.ts
```

### Example Ticket Test

```typescript
import { test, expect } from "@playwright/test";
import { login } from "../../helpers/auth";
import { config } from "../../helpers/config";

test("QX7-XXXXX - Sample Description", async ({ page }) => {
  // STEP 1: Sample login
  await login(page);

  // STEP 2: Sample open User Permission Settings
  await page.goto(`/admin/user/edit/${config.userId}`);

  // STEP 3: Sample add test assertions
  await expect(page).toHaveURL(/\/admin\/user\/edit/);
});
```

## Test Results and Reports

Playwright generates test execution results and reports.

| Directory            | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| `test-results/`      | Test execution results and failure attachments |
| `playwright-report/` | HTML test report                               |
| `blob-report/`       | Blob reporter output                           |

These generated directories are excluded from Git.

**To view the HTML report:**

```bash
npm run report
```

## Git and Repository Guidelines

### Files to Commit

The following files should be committed:

- Source code under `helpers/` and `tests/`
- `.env.example`
- `.nvmrc`
- `package.json`
- `package-lock.json`
- `playwright.config.ts`
- `tsconfig.json`
- `README.md`
- `INSTALL.md`

### Files Not to Commit

The following should not be committed:

- `.env`
- `node_modules/`
- `test-results/`
- `playwright-report/`
- Authentication state files

## Installation

For complete installation instructions, including Node.js, Playwright dependencies, browser installation, and environment configuration, refer to the [INSTALL.md](INSTALL.md).

---

**QX7 Playwright Automation**

Built with Playwright Test and TypeScript.
