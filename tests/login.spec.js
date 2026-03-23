import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('test login', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const loginPage = new LoginPage(page);
    await loginPage.enterUsername('Admin');
    await loginPage.enterPassword('admin123');
    await loginPage.clickLogin();

    await page.pause();
});