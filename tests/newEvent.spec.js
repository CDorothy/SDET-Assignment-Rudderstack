import {test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import { connectionPage } from '../pages/connectionPage';
import { identifyUsers } from '../utils/rudderApiCall';

test('Making Identify call to send an event to HTTP source', async({page}) => {

    const login = new loginPage(page);

    await login.goToRudderstack(process.env.URL);
    await login.login(process.env.USER_NAME, process.env.PASSWORD);
    await page.waitForTimeout(4000);

    const connection = new connectionPage(page);
    const dataPlaneUrl = await connection.getdataPlaneUrl();
    const writeKey = await connection.getwriteKey();

    console.log("The data plane url is: ", dataPlaneUrl);
    console.log("The write key is: ", writeKey);

    const response = await identifyUsers(dataPlaneUrl, writeKey);

    console.log("API Response is: ", response);
    expect(response.status).toBe(200);

    
    await page.close();


})