export class CheckOutPage {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.checkOutBtn = page.locator("//button[@id='checkout']");
        this.continueBtn = page.getByRole('button', { name: "Continue" });
        this.firstNameField = page.getByPlaceholder("First Name");
        this.lastNameField = page.getByPlaceholder("Last Name");
        this.zipCodeField = page.getByPlaceholder("Zip/Postal Code");
        this.headerOverview = page.locator("//*[@class='title' and contains(text(),'Checkout: Overview')]");
        this.headerInformation = page.locator("//*[@class='title' and contains(text(),'Checkout: Your Information')]");
        this.finishBtn = page.getByRole('button', { name: 'Finish' });
        this.errorMessage = page.locator('[data-test="error"]');
        this.itemTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.backHomeBtn = page.getByRole('button', { name: 'Back Home' });
    }

    async fillInformation(firstName, lastName, zipCode) {
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.zipCodeField.fill(zipCode);
    }
}
