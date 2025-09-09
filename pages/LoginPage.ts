import { expect, Page } from "@playwright/test";
import { assert } from "console";

export  

class LoginPage{
    readonly page: Page;

    //selectors
    private usernameInput;
    private passwordInput;
    private loginButton;
    private invalidMessage;
    private homePageHeader;

    constructor(page: Page){
        this.page = page;
        this.usernameInput = this.page.getByPlaceholder('Username');
        this.passwordInput = this.page.getByPlaceholder('Password');
        this.loginButton = this.page.getByRole('button', {name: 'Login'});
        this.invalidMessage = this.page.locator('div.error-message-container.error');
        this.homePageHeader = this.page.getByText("Swag Labs", { exact: true });
    }

    async navigate(url: string){
        await this.page.goto(url);
    }
    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async errorMessage(invalid_login_Message: string){
        await expect(this.invalidMessage).toContainText(invalid_login_Message);

    }

    async validateLogin(){
        await expect(this.homePageHeader).toBeVisible();
    }

}