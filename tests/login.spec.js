import {test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';

test('Login test', async({page}) => {

    const login = new loginPage(page);

    await login.goToRudderstack(process.env.URL);

    await login.login(process.env.USER_NAME, process.env.PASSWORD);

    await page.waitForTimeout(4000);

    await expect(page.locator(login.landingPage)).toHaveText("Connections");
})