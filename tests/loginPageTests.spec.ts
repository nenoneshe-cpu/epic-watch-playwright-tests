import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects';

test.describe('Login Feature Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.setupCleanState();

  });

   test('Verify login components', async () => {
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.fillEmail('user@test.com');
    await loginPage.fillPassword('Password123');
    await loginPage.clickSignIn();
    await loginPage.waitForURL('**/home.html', 5000);
    expect(loginPage.getUrl()).toContain('home.html');
    const isLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    expect(isLoggedIn).toBe('true');
    const loggedUser = await loginPage.getLocalStorage('loggedUser');
    expect(loggedUser).toBe('user@test.com');
  });

  test('Successful Login(Email Access)', async () => {
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.fillEmail('user@test.com');
    await loginPage.fillPassword('Password123');
    await loginPage.clickSignIn();
    await loginPage.waitForURL('**/home.html', 5000);
    expect(loginPage.getUrl()).toContain('home.html');
    const isLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    expect(isLoggedIn).toBe('true');
    const loggedUser = await loginPage.getLocalStorage('loggedUser');
    expect(loggedUser).toBe('user@test.com');
  });

  test('Wrong Password', async () => {
    await loginPage.fillEmail('user@test.com');
    await loginPage.fillPassword('WrongPassword');
    await loginPage.clickSignIn();
    await loginPage.verifyErrorMessage('Invalid email or password');
    await loginPage.waitForTimeout(1000);
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.verifyErrorMessage('Invalid email or password');
    expect(loginPage.getUrl()).not.toContain('home.html');
    const isLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    expect(isLoggedIn).toBeNull();
    const loggedUser = await loginPage.getLocalStorage('loggedUser');
    expect(loggedUser).toBeNull();
  });

  test('Invalid Email Format(Email Access)', async () => {
    await loginPage.fillEmail('wrong@test.com');
    await loginPage.fillPassword('Password123');
    await loginPage.clickSignIn();
    await loginPage.verifyErrorMessage('Invalid email or password');
    await loginPage.waitForTimeout(1000);
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.verifyErrorMessage('Invalid email or password');
    expect(loginPage.getUrl()).not.toContain('home.html');
    const isLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    expect(isLoggedIn).toBeNull();
  });

  test('Empty Email Field', async () => {
    await loginPage.fillPassword('Password123');
    const isEmailEmpty = await loginPage.isEmailFieldEmpty();
    expect(isEmailEmpty).toBe(true);
    await loginPage.clickSignIn();
    await loginPage.waitForTimeout(500);
    await loginPage.validationMessageErrorEmail();
    await loginPage.verifyUrlOnLoginPage();
    expect(loginPage.getUrl()).not.toContain('home.html');
  });

  test('Empty Password Field', async () => {
    await loginPage.fillEmail('user@test.com');
    const isPasswordEmpty = await loginPage.isPasswordFieldEmpty();
    expect(isPasswordEmpty).toBe(true);
    await loginPage.clickSignIn();
    await loginPage.waitForTimeout(500);
    await loginPage.validationMessageErrorPassword()
    await loginPage.verifyUrlOnLoginPage();
    expect(loginPage.getUrl()).not.toContain('home.html');
  });

  test('Both Empty Fields', async () => {
    const isEmailEmpty = await loginPage.isEmailFieldEmpty();
    const isPasswordEmpty = await loginPage.isPasswordFieldEmpty();
    expect(isEmailEmpty).toBe(true);
    expect(isPasswordEmpty).toBe(true);
    // await loginPage.pauseOnLogin();
    await loginPage.clickSignIn();
    await loginPage.waitForTimeout(500);
    await loginPage.validationMessageErrorEmail();
    await loginPage.verifyUrlOnLoginPage();
    expect(loginPage.getUrl()).not.toContain('home.html');
  });
});
