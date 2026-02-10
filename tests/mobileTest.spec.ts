import { test, expect } from '@playwright/test';
import { LoginPage, HomePage, PlayerPage } from '../page-objects';

test.describe('Login Feature Tests Mobile', () => {
  let loginPage: LoginPage;
  let homePage: HomePage;
  let playerPage: PlayerPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    playerPage = new PlayerPage(page);
    await loginPage.setupCleanState();
  });

   test('Login/Logout End To End Flow Mobile', async () => {
  
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.verifyEmailFieldVisible();
    await loginPage.verifyPasswordFieldVisible();
    await loginPage.verifySignInButtonVisible();
    await loginPage.fillEmail('user@test.com');
    await loginPage.fillPassword('Password123');
    await loginPage.clickSignIn();
    await loginPage.waitForURL('**/home.html', 5000);
    await homePage.verifyOnHomePage();
    //await homePage.pauseOnHomePage();
    const isLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    const loggedUser = await loginPage.getLocalStorage('loggedUser');
    expect(isLoggedIn).toBe('true');
    expect(loggedUser).toBe('user@test.com');
    await homePage.verifyHomePageLoaded(5000);
    await homePage.verifyHeaderText();
    await homePage.clickBigBuckBunnyMovie();
    await playerPage.waitForURL('**/player.html', 5000);
    await playerPage.verifyOnPlayerPage();
    await playerPage.verifyPlayerVisible();
    await playerPage.verifyVideoLoaded();
    await playerPage.verifyVideoAutoplay();
    await playerPage.verifyVideoControls();
    await playerPage.verifyVideoSource();
    await playerPage.verifyBackButtonVisible();
    await playerPage.clickBack();
    await playerPage.waitForURL('**/home.html', 5000);
    await homePage.verifyOnHomePage();
    await homePage.verifyHomePageLoaded();
    const stillLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    const stillUser = await loginPage.getLocalStorage('loggedUser');
    expect(stillLoggedIn).toBe('true');
    expect(stillUser).toBe('user@test.com');
    await homePage.verifyLogoutButtonVisible();
    await homePage.clickLogout();
    await homePage.waitForURL('**/index.html', 5000);
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.verifyEmailFieldVisible();
    await loginPage.verifyPasswordFieldVisible();
    await loginPage.verifySignInButtonVisible();
  });
});
