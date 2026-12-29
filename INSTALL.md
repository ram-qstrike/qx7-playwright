# QX7 Playwright - Installation Guide

This guide explains how to install, configure, and initialize the existing QX7 Playwright automation framework on macOS and Windows.

Follow these instructions to set up the project on a new development machine.

## Prerequisites

Before starting, make sure you have:

- macOS or Windows
- Terminal (macOS) or PowerShell (Windows)
- Git
- Internet connection
- Access to the QX7 Git repository
- Access to the QX7 application
- Valid QX7 login credentials

## 1. Clone the Repository

Clone the QX7 Playwright repository from Git.

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd qx7-playwright
```

Make sure you are inside the project root before proceeding.

## 2. Install NVM

NVM (Node Version Manager) allows you to install and manage multiple Node.js versions.

Installation instructions depend on your operating system.

### macOS

#### Step 1. Check if NVM is already installed

Open your Mac terminal and run:

```bash
nvm --version
```

There are two possible outcomes:

- If you see a version number, NVM is already installed.
- If you see `command not found: nvm`, install it first.

#### Step 2. Install NVM if necessary

Install NVM using its official installation script:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

After installation, close and reopen your terminal.

Verify:

```bash
nvm --version
```

If the command is still not recognized, configure your Mac's shell profile (`.zshrc`).

Official documentation:

https://github.com/nvm-sh/nvm

### Windows

Windows requires a separate implementation called NVM for Windows.

#### Step 1. Check if NVM for Windows is already installed

Open PowerShell and run:

```powershell
nvm version
```

There are two possible outcomes:

- If you see a version number, NVM for Windows is already installed.
- If the command is not recognized, install it first.

#### Step 2. Install NVM for Windows if necessary

Download the installer from the official repository:

https://github.com/coreybutler/nvm-windows/releases

1. Download the latest `nvm-setup.exe`.
2. Run the installer.
3. Follow the installation instructions.
4. Close and reopen PowerShell.

Verify:

```powershell
nvm version
```

**Important:**

If you already have Node.js installed directly on Windows, make sure there are no conflicting Node.js installations or PATH entries.

Official documentation:

https://github.com/coreybutler/nvm-windows

## 3. Install and Activate Node.js 22

The project includes an `.nvmrc` file that specifies the required Node.js version.

### macOS

From the project root, run:

```bash
nvm install
```

Activate the project-specific Node.js version:

```bash
nvm use
```

### Windows

NVM for Windows does not automatically read `.nvmrc`.

Install Node.js 22 explicitly:

```powershell
nvm install 22
```

Activate Node.js 22:

```powershell
nvm use 22
```

### Verify the installation

Run:

```bash
node -v
npm -v
```

On macOS, you can also verify the active NVM version:

```bash
nvm current
```

On Windows, run:

```powershell
nvm current
```

You should see Node.js `v22.x.x`.

## 4. Install Project Dependencies

Install the dependencies defined in `package-lock.json`.

From the project root, run:

```bash
npm install
```

This installs the required project dependencies, including:

- Playwright Test
- TypeScript
- dotenv
- Other dependencies defined in `package.json`

Verify the installed dependencies:

```bash
npm list --depth=0
```

**Important:**

Always use `npm install` when setting up the project for the first time.

The existing `package.json` and `package-lock.json` already define the project's dependencies. There is no need to initialize a new Playwright project.

## 5. Install Playwright Chromium

Chromium is the initial browser used by this project.

Install the required browser:

```bash
npx playwright install chromium
```

Verify installed browsers:

```bash
npx playwright install --list
```

These commands work on both macOS and Windows.

## 6. Configure Environment Variables

The project uses `.env` to store application settings and authentication credentials.

### Step 1. Create your local .env file

From the project root, create your local `.env` file using the existing environment template.

**macOS:**

```bash
cp .env.example .env
```

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

This creates a local `.env` file using the existing environment variable template.

### Step 2. Configure your credentials

Open `.env` and fill in the required values:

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

### Environment Variable Descriptions

| Variable       | Description                     |
| -------------- | ------------------------------- |
| `QX7_BASE_URL` | QX7 application URL.            |
| `QX7_EMAIL`    | Your QX7 login email.           |
| `QX7_PASSWORD` | Your QX7 login password.        |
| `QX7_USER_ID`  | User ID used in test scenarios. |
| `QX7_BROWSER`  | Browser configuration.          |

**Important:**

- Use your own QX7 credentials.
- Do not commit your `.env` file.
- Do not share your credentials with other developers.
- Keep `.env.example` free of actual credentials.
- Make sure all required environment variables are populated before running tests.

## 7. Verify the Installation

After installing the dependencies, browser, and environment configuration, verify that the project is working correctly.

### Check Node.js

```bash
node -v
```

Expected: `v22.x.x`

### Check npm

```bash
npm -v
```

### Check Playwright

```bash
npx playwright --version
```

Expected: Playwright Test `1.66.1`.

### Check installed dependencies

```bash
npm list --depth=0
```

### Check TypeScript

```bash
npx tsc --noEmit
```

### Run the initialization test

```bash
npx playwright test tests/init.spec.ts --headed
```

The initialization test verifies that:

- Playwright can launch Chromium.
- The application is accessible.
- The authentication helper works correctly.
- Login successfully redirects to the QX7 admin dashboard.

If the test passes, the initial project setup is complete.

## 8. Troubleshooting

### NVM command not found

**macOS example:**

```text
command not found: nvm
```

Make sure NVM is installed and configured in your shell profile (`.zshrc`).

Restart your terminal and verify:

```bash
nvm --version
```

**Windows example:**

```text
'nvm' is not recognized as an internal or external command
```

Make sure NVM for Windows is installed correctly and its installation directory is included in your system PATH.

Restart PowerShell and verify:

```powershell
nvm version
```

### Node.js version mismatch

**macOS:**

Activate the project's configured Node.js version:

```bash
nvm use
```

**Windows:**

Activate Node.js 22 explicitly:

```powershell
nvm use 22
```

Verify:

```bash
node -v
```

### Missing project dependencies

Example:

```text
Error: Cannot find module '@playwright/test'
```

Install the project dependencies:

```bash
npm install
```

### Missing dotenv module

Example:

```text
Error: Cannot find module 'dotenv'
```

Run:

```bash
npm install
```

### Browser not installed

Example:

```text
Executable doesn't exist
```

Install Chromium:

```bash
npx playwright install chromium
```

### Missing environment variables

Example:

```text
Error: Missing required environment variable: QX7_EMAIL
```

Check that:

1. Your `.env` file exists in the project root.
2. All required environment variables are populated.
3. Variable names match those defined in `.env.example`.

If `.env` does not exist, create it using the appropriate command.

**macOS:**

```bash
cp .env.example .env
```

**Windows (PowerShell):**

```powershell
Copy-Item .env.example .env
```

## 9. Next Steps

Once the installation and initialization test are successful, refer to `README.md` for the following:

- Project structure and file descriptions.
- Technology stack and configuration.
- Environment variable management.
- Authentication helper usage.
- Playwright configuration.
- Available npm commands.
- Running individual tests.
- Ticket test organization.
- Creating new ticket automation scripts.
- Test results and HTML reports.
- Git and repository guidelines.

See the [README.md](README.md) for the complete project documentation.

---

**QX7 Playwright Automation**

Built with Playwright Test and TypeScript.
