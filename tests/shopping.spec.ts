import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import credentialsJson from '../test_data/credentials.json';
import { iCredentials } from '../page_details/iCredentials';
import { HomePage } from '../pages/HomePage';

//cast json data to the interface
const credentials: iCredentials = credentialsJson as iCredentials;

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(credentials.url);
   
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.validateLogin();
});

test('Add a product to the car and verify product is added', async ({page}) =>{
    const homePage = new HomePage(page);
    await homePage.getProduct();
    await homePage.verifyProduct();
    await homePage.addProduct();
    await homePage.verifyCart();
    await homePage.logUserOut(credentials.url);

});