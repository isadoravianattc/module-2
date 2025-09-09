import { expect, Page } from "@playwright/test";
import { assert } from "console";

export  

class HomePage{
    readonly page: Page;

    //selectors
    private product;
    private addBtn;
    private shopCart;
    private menu;
    private logOut;


    constructor(page: Page){
        this.page = page;
        this.product = this.page.getByText('Sauce Labs Backpack', {exact:true});
        this.addBtn = this.page.getByRole('button', {name: 'Add to cart'});
        this.shopCart = this.page.locator('#shopping_cart_container');       
        this.menu = this.page.getByRole('button',{name: 'Open Menu'});
        this.logOut = this.page.getByRole('link', {name: 'Logout'});

    }
    async getProduct(){
        await this.product.click();
    }
    async verifyProduct(){
         await expect(this.product).toBeVisible();
    }
    async addProduct(){
        await this.addBtn.click();
        await this.shopCart.click();
    }

    async verifyCart(){
        await expect(this.product).toBeVisible();
    }
    async logUserOut(url: string){
        await this.menu.click();
        await this.logOut.click();
        await expect(this.page).toHaveURL(url);
    }
}