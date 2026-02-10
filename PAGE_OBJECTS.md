# Page Object Model Implementation

## Overview

The test suite has been refactored to use the **Page Object Model (POM)** pattern, which improves maintainability, reusability, and readability of automated tests.

## 📁 Page Objects Structure

```
Playwright/page-objects/
├── BasePage.ts          # Base class with common methods
├── LoginPage.ts         # Login page object
├── HomePage.ts          # Home page object
├── PlayerPage.ts        # Player page object
└── index.ts             # Barrel export for easy imports
```

## 🏗️ Page Object Classes

### 1. BasePage (Base Class)

**File**: `page-objects/BasePage.ts`

The base class provides common functionality shared across all page objects:

```typescript
export class BasePage {
  readonly page: Page;
  
  // Navigation
  async goto(url: string): Promise<void>
  async waitForURL(urlPattern: string, timeout?: number): Promise<void>
  getUrl(): string
  
  // localStorage
  async clearLocalStorage(): Promise<void>
  async getLocalStorage(key: string): Promise<string | null>
  async setLocalStorage(key: string, value: string): Promise<void>
  
  // Utilities
  async waitForTimeout(ms: number): Promise<void>
  async clearCookies(): Promise<void>
  async reload(): Promise<void>
}
```

**Key Methods**:
- `goto()` - Navigate to URL
- `getLocalStorage()` / `setLocalStorage()` - Storage operations
- `waitForURL()` - Wait for page navigation
- `clearCookies()` / `reload()` - Browser operations

### 2. LoginPage

**File**: `page-objects/LoginPage.ts`

Handles login page interactions and validations:

```typescript
export class LoginPage extends BasePage {
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  
  // Methods
  async navigateToLogin(): Promise<void>
  async fillEmail(email: string): Promise<void>
  async fillPassword(password: string): Promise<void>
  async login(email: string, password: string): Promise<void>
  async verifyOnLoginPage(): Promise<void>
  async verifyErrorMessage(expectedText: string): Promise<void>
  async setupCleanState(): Promise<void>
}
```

**Key Methods**:
- `login()` - Complete login flow
- `verifyErrorMessage()` - Validate error messages
- `setupCleanState()` - Clear state before tests

### 3. HomePage

**File**: `page-objects/HomePage.ts`

Manages home page (movie catalog) interactions:

```typescript
export class HomePage extends BasePage {
  readonly movieCarousel: Locator;
  readonly movieCards: Locator;
  readonly logoutButton: Locator;
  
  // Methods
  async clickMovie(index: number): Promise<void>
  async getMovieCardCount(): Promise<number>
  async verifyMinimumMovies(minCount: number): Promise<void>
  async verifyMovieCardElements(index: number): Promise<void>
  async clickLogout(): Promise<void>
  async verifyHomePageLoaded(timeout?: number): Promise<void>
}
```

**Key Methods**:
- `clickMovie()` - Select a movie
- `getMovieCardCount()` - Get number of movies
- `verifyHomePageLoaded()` - Validate page state
- `clickLogout()` - Logout flow

### 4. PlayerPage

**File**: `page-objects/PlayerPage.ts`

Handles video player page interactions:

```typescript
export class PlayerPage extends BasePage {
  readonly videoPlayer: Locator;
  readonly backButton: Locator;
  
  // Methods
  async getSelectedVideoUrl(): Promise<string | null>
  async verifyVideoLoaded(): Promise<void>
  async getVideoAutoplay(): Promise<boolean>
  async getVideoControls(): Promise<boolean>
  async getVideoSrc(): Promise<string>
  async verifyPlayerLoaded(): Promise<void>
  async clickBack(): Promise<void>
}
```

**Key Methods**:
- `getSelectedVideoUrl()` - Get video from localStorage
- `verifyPlayerLoaded()` - Validate player state
- `getVideoSrc()` - Get video source
- `clickBack()` - Return to home

## 🧪 Refactored Tests

### Test Files

Both test files have been refactored to use page objects:

#### 1. loginPageTests.spec.ts

**Before (Direct Locators)**:
```typescript
const emailField = page.locator('#email');
await emailField.fill('user@test.com');
const errorMessage = page.locator('#errorMessage');
await expect(errorMessage).toBeVisible();
```

**After (Page Objects)**:
```typescript
const loginPage = new LoginPage(page);
await loginPage.fillEmail('user@test.com');
await loginPage.verifyErrorMessage('Invalid email or password');
```

#### 2. endToEndTests.spec.ts

**Before (Mixed interactions)**:
```typescript
const movieCards = page.locator('.movie-card');
await movieCards.nth(0).click();
const selectedVideo = await page.evaluate(() => localStorage.getItem('selectedVideo'));
```

**After (Page Objects)**:
```typescript
await homePage.clickMovie(0);
const selectedVideo = await playerPage.getSelectedVideoUrl();
```

## ✅ Tests Summary

### Test Coverage (18 Total Tests)

**Login Page Tests (2)**:
- ✅ Valid Login with Credentials
- ✅ Invalid Password with Valid Email

**End-to-End Tests (4 × 3 browsers)**:
- ✅ Full Registration to Logout Flow
- ✅ Watch Multiple Movies in Sequence
- ✅ Alternate Between Movies
- ✅ Session Persistence After Refresh

**Total Across All Browsers**: 18 tests
**Status**: ✅ **ALL PASSING** (57.9s)

## 🎯 Benefits of Page Object Model

### 1. **Maintainability**
- Locators are centralized in one place
- Easy to update selectors when UI changes
- One change fixes all related tests

### 2. **Reusability**
- Page methods can be shared across multiple tests
- Reduces code duplication
- Common actions are abstracted

### 3. **Readability**
- Tests read like user actions
- Clear intent and business logic
- Self-documenting code

### 4. **Scalability**
- Easy to add new page objects
- New developers can understand tests quickly
- Consistent patterns across all tests

### 5. **Reliability**
- Encapsulated waits and timing
- Consistent element verification
- Reduced flakiness

## 📝 Example Usage

### Before (Direct Playwright):
```typescript
test('Login test', async ({ page }) => {
  await page.goto('http://localhost:8000/index.html');
  await page.fill('#email', 'user@test.com');
  await page.fill('#password', 'Password123');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/home.html');
  expect(page.url()).toContain('home.html');
});
```

### After (Page Object Model):
```typescript
test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login('user@test.com', 'Password123');
  await loginPage.waitForURL('**/home.html');
  expect(loginPage.getUrl()).toContain('home.html');
});
```

## 🚀 Running Tests

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Run specific test file
npx playwright test tests/loginPageTests.spec.ts

# Debug mode
npm run test:debug

# View HTML report
npm run test:report
```

## 📚 Best Practices

1. **One page = One page object class**
2. **Group related elements and methods**
3. **Use descriptive method names**
4. **Encapsulate waits and timeouts**
5. **Avoid test logic in page objects**
6. **Use assertions in tests, not page objects**
7. **Keep page objects simple and focused**

## 🔄 Adding New Tests

When adding new tests using page objects:

```typescript
import { LoginPage, HomePage, PlayerPage } from '../page-objects';

test('New test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  
  // Setup
  await loginPage.setupCleanState();
  
  // Actions
  await loginPage.login('user@test.com', 'Password123');
  await loginPage.waitForURL('**/home.html');
  
  // Assertions
  await homePage.verifyHomePageLoaded();
});
```

## 🔧 Extending Page Objects

To add functionality:

```typescript
export class LoginPage extends BasePage {
  // New locator
  readonly rememberMeCheckbox = this.page.locator('[type="checkbox"]');
  
  // New method
  async loginWithRememberMe(email: string, password: string): Promise<void> {
    await this.login(email, password);
    await this.rememberMeCheckbox.check();
  }
}
```

---

**Version**: 1.0
**Last Updated**: February 6, 2026
**Pattern**: Page Object Model
**Status**: ✅ All Tests Passing
