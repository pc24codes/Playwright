const { expect } = require('@playwright/test');

exports.CartPage = class CartPage {

    /**
       * @param {import('@playwright/test').Page} page
       */

    constructor(page) {
        this.page = page;

        this.cartItems = page.locator('[data-test="inventory-item"]');

        this.continueShoppingBtn = page.locator("#continue-shopping");

        this.checkOutBtn = page.locator("//button[@id='checkout']");

        this.cartHeader = page.locator("//span[@class='title']");
    }


    async checkDescription(productName) {
        let item = this.cartItems.filter({ hasText: productName })

        await item.isVisible();

        await expect(item).toContainText(productName);
    }

    async removeProduct(productName) {
        let item = this.cartItems.filter({ hasText: productName })

        await item.isVisible();

        await item.getByRole('button', { name: 'Remove' }).isEnabled();


    }
}