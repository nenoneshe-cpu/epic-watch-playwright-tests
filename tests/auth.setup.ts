import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '..', '.auth', 'user.json');

setup('Setup authentication state', async ({ page }) => {
    await page.goto('http://localhost:8000/index.html');
    await page.getByRole('textbox', { name: 'Email address' }).fill('user@test.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('heading', { name: 'Recommended for You' })).toBeVisible();
    await page.context().storageState({ path: authFile });      

});
