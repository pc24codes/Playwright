import { expect } from '@playwright/test';

exports.InventoryPage = class InventoryPage {

    constructor(page) {
        this.page = page;
        // Product-specific Add to cart buttons.
        this.addSauceLabsBackpack = page.locator("//button[@name='add-to-cart-sauce-labs-backpack']");

        this.addSauceLabsBikeLight = page.locator("//button[@name='add-to-cart-sauce-labs-bike-light']");

        this.addSauceLabsTshirt = page.locator("//button[@name='add-to-cart-sauce-labs-bolt-t-shirt']");

        this.addSauceFleecejacket = page.locator("//button[@name='add-to-cart-sauce-labs-fleece-jacket']");

        this.addSauceLabsOneSie = page.locator("//button[@name='add-to-cart-sauce-labs-onesie']");


        this.addOneSizeFitsAll = page.locator("//button[@name='add-to-cart-test.allthethings()-t-shirt-(red)']");


        this.sortBtn = page.locator("//select[@data-test='product-sort-container']")


        // Product cards used to find items by name.
        this.productCards = page.locator('[data-test="inventory-item"]');



        this.cartBtn = page.locator("//a[@data-test='shopping-cart-link']");
    }

    async addProduct(productName) {

        // Limit the button lookup to the matching product card.
        let card = this.productCards.filter({ hasText: productName });

        await card.getByRole('button', { name: 'Add to cart' }).click();


    }

    async checkCartCount() {
        // Read the quantity displayed on the cart badge.
        return await this.cartBtn.innerText();

    }

    async checkRemoveBtn(productName) {
        let card = this.productCards.filter({ hasText: productName });

        await expect(card.getByRole('button', { name: 'Remove' })).toBeEnabled();
    }
}
