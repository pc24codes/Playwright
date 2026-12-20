import { test, page, expect } from "@playwright/test"

export class CheckOutPage {

    /**
      * @param {import('@playwright/test').Page} page
      */

    constructor(page) {
        this.page = page;

        this.checkOutBtn = page.locator("//button[@id='checkout']");

        this.continueBtn = page.getByRole('button', { name: "Continue" });

        this.userNameField = page.getByPlaceholder("User Name");

        this.lastNameField = page.getByPlaceholder("Last Name");

        this.zipCodeField = page.getByPlaceholder("Zip/Postal Code");

        this.headerOverview = page.locator("//*[@class='title' and contains(text(),'Checkout: Overview')]");

        this.headerOverview = page.locator("//*[@class='title' and contains(text(),'Checkout: Your Information')]");


    }






}
