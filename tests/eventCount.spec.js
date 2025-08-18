import {test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import { destinationPage } from '../pages/destinationPage';

test('Getting the count of delivered and failed events', async({page}) => {

    const login = new loginPage(page);

    await login.goToRudderstack(process.env.URL);
    await login.login(process.env.USER_NAME, process.env.PASSWORD);
    
    await page.waitForTimeout(4000);
    await expect(page.locator(login.landingPage)).toHaveText("Connections");

    const destination = new destinationPage(page);

    await destination.goToDestination();

    const deliverCount = await destination.deliveredEvents();
    const failedCount = await destination.failedEvents();

    console.log(deliverCount);
    console.log(failedCount);

    await page.close();


})