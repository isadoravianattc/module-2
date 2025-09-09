import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import credentialsJson from '../test_data/credentials.json';
import { iCredentials } from '../page_details/iCredentials';
  
//cast json data to the interface
const credentials: iCredentials = credentialsJson as iCredentials;

test.beforeEach(async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.navigate(credentials.url);
});
test('Successful login with valid credentials', async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.validateLogin();
});
test("Login with invalid username and verify error message", async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.invalid_username, credentials.password);
    await  loginPage.errorMessage(credentials.invalid_login_message);

});
test("Login with invalid password and verify error message", async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login(credentials.username, credentials.invalid_password);
    await  loginPage.errorMessage(credentials.invalid_login_message);

});


