import { test as baseTest } from '@playwright/test';
import { HomePage, LoginPage, PlayerPage } from '../page-objects';

type MyFixtures = {
    homePage: HomePage;
    loginPage: LoginPage;
    playerPage: PlayerPage;
}

export const test = baseTest.extend<MyFixtures>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page))
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page))
    },
    playerPage: async ({ page }, use) => {
        await use(new PlayerPage(page))
    }
});

export { expect } from '@playwright/test';