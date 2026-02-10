import { test } from '../fixtures/BaseCustomFixtures';
import { expect } from '@playwright/test';


test.describe('End-to-End Flows', () => {
  const testData = {
    user1: 'user@test.com',
    password1: 'Password123'

  };
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto('http://localhost:8000/home.html');
  });

  test('Login to recommended section play movie and logout', async ({ loginPage, homePage, playerPage }) => {
    await homePage.verifyOnHomePage();
    await homePage.verifyHomePageLoaded(5000);
    await homePage.verifyHeaderText();
    await homePage.verifyMovieBigBuckBunnyCardElementsAndText(5000);
    await homePage.clickBigBuckBunnyMovie();
    await playerPage.waitForURL('**/player.html', 5000);
    await playerPage.verifyOnPlayerPage();
    await playerPage.verifyPlayerVisible();
    // await homePage.pauseOnHomePage(); // pause for debugging
    await playerPage.verifyPlayerLoaded();
    await playerPage.verifyBackButtonVisible();
    await playerPage.clickBack();
    await playerPage.waitForURL('**/home.html', 5000);
    await homePage.verifyOnHomePage();
    await homePage.verifyHomePageLoaded();
    const stillLoggedIn = await loginPage.getLocalStorage('isLoggedIn');
    const stillUser = await loginPage.getLocalStorage('loggedUser');
    expect(stillLoggedIn).toBe('true');
    expect(stillUser).toBe(testData.user1);
    await homePage.verifyLogoutButtonVisible();
    await homePage.clickLogout();
    await homePage.waitForURL('**/index.html', 5000);
    await loginPage.verifyUrlOnLoginPage();
    await loginPage.verifyEmailFieldVisible();
    await loginPage.verifyPasswordFieldVisible();
    await loginPage.verifySignInButtonVisible();
  });

  test('Switching between movies', async ({ homePage, playerPage }) => {
    await homePage.verifyOnHomePage();
    await homePage.verifyMovieBigBuckBunnyCardElementsAndText(5000);
    await homePage.clickBigBuckBunnyMovie();
    await playerPage.waitForURL('**/player.html', 5000);
    const movie1Url = await playerPage.getSelectedVideoUrl();
    await playerPage.clickBack();
    await playerPage.waitForURL('**/home.html', 5000);
    await homePage.clickElephantDreamMovie();
    await playerPage.waitForURL('**/player.html', 5000);
    const movie2Url = await playerPage.getSelectedVideoUrl();
    await playerPage.clickBack();
    await playerPage.waitForURL('**/home.html', 5000);
    await homePage.clickBigBuckBunnyMovie();
    await playerPage.waitForURL('**/player.html', 5000);
    const movie1UrlAgain = await playerPage.getSelectedVideoUrl();
    expect(movie1UrlAgain).toBe(movie1Url);
    expect(movie1UrlAgain).not.toBe(movie2Url);
    const videoSrc = await playerPage.getVideoSrc();
    expect(videoSrc).toBe(movie1Url);
  });
});
