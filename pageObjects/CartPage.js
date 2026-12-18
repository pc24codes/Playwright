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


    async checkDescription(productName, price, quantity) {
        let item = this.cartItems.filter({ hasText: productName })


        await item.isVisible();

        await expect(item).toContainText(productName);

        await expect(item.locator("xpath=.//div[@class='inventory_item_price']")).toHaveText(price);

        await expect(item.locator("xpath=.//div[@class='cart_quantity']")).toHaveText(quantity);
    }

    async removeProduct(productName) {
        let item = this.cartItems.filter({ hasText: productName })

        await item.isVisible();

        await item.getByRole('button', { name: 'Remove' }).isEnabled();

        await item.getByRole('button', { name: 'Remove' }).click();

    }


}