# 🎭 Playwright Test Automation Portfolio

![Playwright Tests](https://github.com/YOUR_USERNAME/playwright-portfolio/actions/workflows/playwright.yml/badge.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Playwright](https://img.shields.io/badge/Playwright-1.44-green)

A professional test automation framework built with **Playwright** and **TypeScript**, demonstrating real-world QA automation skills including Page Object Model, API testing, and CI/CD integration.

---

## 🚀 Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | Browser automation & testing |
| TypeScript | Type-safe test development |
| GitHub Actions | CI/CD pipeline |
| Page Object Model | Test architecture pattern |

---

## 📁 Project Structure

```
playwright-portfolio/
├── pages/                    # Page Object Model classes
│   ├── TodoPage.ts           # Todo app page object
│   └── DragPage.ts           # Drag & drop page object
├── tests/                    # Test specifications
│   ├── todo.spec.ts          # Todo app E2E tests (15 tests)
│   ├── navigation.spec.ts    # Visual & navigation tests
│   └── api.spec.ts           # REST API tests (7 tests)
├── .github/
│   └── workflows/
│       └── playwright.yml    # CI/CD pipeline
├── playwright.config.ts      # Playwright configuration
└── tsconfig.json             # TypeScript configuration
```

---

## ✅ What's Tested

### 🖥️ End-to-End Tests (`todo.spec.ts`)
- ✅ Adding single and multiple todo items
- ✅ Completing todos and verifying state
- ✅ Filtering todos (Active / Completed / All)
- ✅ Editing existing todos
- ✅ Deleting todos and clearing completed

### 🌐 Navigation & Visual Tests (`navigation.spec.ts`)
- ✅ Homepage loads correctly
- ✅ Mobile viewport responsiveness (375px)
- ✅ Keyboard navigation
- ✅ Zero console errors on page load

### 🔌 API Tests (`api.spec.ts`)
- ✅ GET - Fetch single and list resources
- ✅ POST - Create new resources
- ✅ PUT - Update existing resources
- ✅ DELETE - Remove resources
- ✅ Error handling (404 responses)
- ✅ Response time performance check (<3s)

---

## 🏃 Running Tests Locally

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/playwright-portfolio.git
cd playwright-portfolio

# Install dependencies
npm install

# Install browsers
npx playwright install
```

### Run Tests
```bash
# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Run specific test file
npx playwright test tests/todo.spec.ts

# Run with interactive UI
npm run test:ui

# View HTML report
npm run test:report
```

---

## 🔄 CI/CD Pipeline

Tests run automatically via **GitHub Actions** on:
- Every push to `main` / `master`
- Every Pull Request
- Daily at 8:00 AM UTC (scheduled)

Test reports are uploaded as artifacts and retained for 30 days.

---

## 📊 Test Coverage

| Area | Tests | Browsers |
|------|-------|---------|
| E2E Todo App | 13 tests | Chrome, Firefox, Mobile |
| Navigation | 5 tests | Chrome, Firefox, Mobile |
| API | 7 tests | N/A (API level) |
| **Total** | **25 tests** | **3 environments** |

---

## 🧠 Key Concepts Demonstrated

- **Page Object Model (POM)** — Reusable, maintainable page classes
- **Fixtures & beforeEach** — Clean test setup and teardown
- **Assertions** — Both hard and soft assertions
- **API Testing** — Full CRUD operations with schema validation
- **Cross-browser testing** — Chrome, Firefox, Mobile Chrome
- **CI/CD** — Automated testing with GitHub Actions

---

## 👤 Author

**[Your Name]**
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com
