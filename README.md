# Playwright Tests for Epic Watch

This directory contains all end-to-end tests for the Epic Watch Netflix Clone application using Playwright.

## 📁 Directory Structure

```
Playwright/
├── playwright.config.ts          # Playwright configuration
├── testplan.md                   # Comprehensive test plan
├── README.md                     # This file
└── tests/
    ├── loginPageTests.spec.ts    # Authentication tests
    └── endToEndTests.spec.ts     # Complete user journey tests
```

## 🧪 Test Files

### 1. loginPageTests.spec.ts
Tests for login page authentication:
- Valid login with correct credentials
- Invalid password with valid email
- Other authentication scenarios

### 2. endToEndTests.spec.ts
Complete end-to-end user journey tests:
- Full registration to logout flow
- Watch multiple movies in sequence
- Alternate between movies
- Session persistence after refresh

## 🚀 Running Tests

### Run all tests
```bash
cd Playwright
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/loginPageTests.spec.ts
npx playwright test tests/endToEndTests.spec.ts
```

### Run tests with UI mode
```bash
npx playwright test --ui
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests for specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Debug tests
```bash
npx playwright test --debug
```

## 📋 Test Configuration

The `playwright.config.ts` includes:
- **Test directory**: `./tests`
- **Output directory**: `./test-results`
- **Browsers**: Chromium, Firefox, WebKit
- **Base URL**: `http://localhost:8000`
- **Automatic server startup**: Both webserver (8000) and API server (3000)

## ✅ Test Coverage

- **Authentication**: Login validation, error handling
- **Navigation**: Page redirects, session management
- **User Interactions**: Movie selection, logout
- **Video Playback**: Player initialization and controls
- **Session Management**: localStorage persistence, logout
- **Error Handling**: Invalid credentials, missing fields

## 📊 Success Criteria

- All tests must pass (100%)
- No console errors during test execution
- Expected page redirects verified
- localStorage state validated
- Video player functionality confirmed

## 🔧 Prerequisites

Ensure the following services are running:
- Web server on `http://localhost:8000` (webserver.js)
- API server on `http://localhost:3000` (server.js)

## 📝 Test Data

### Valid Credentials
- Email: `user@test.com`, Password: `Password123`
- Email: `nenoneshe@gmail.com`, Password: `Password1`

### Test Movies
1. Big Buck Bunny (Rating: 5/5)
2. Elephant's Dream (Rating: 4/5)
3. Sintel (Rating: 5/5)
4. For Bigger Blazes (Rating: 3/5)
5. Tears of Steel (Rating: 4/5)

## 🐛 Troubleshooting

### Tests fail with "Connection refused"
- Ensure both servers are running
- Check that ports 8000 and 3000 are available

### localStorage access errors
- Tests must navigate to a page before accessing localStorage
- Clear localStorage in `beforeEach` after page navigation

### Video player tests fail
- Ensure video URLs are accessible
- Check network connectivity

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Test Plan](testplan.md)
- [Epic Watch Application](../../)

---

**Last Updated**: February 6, 2026
