//@ts-check

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/login';
import { CartPage } from '../../pageObjects/CartPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { CheckOutPage } from '../../pageObjects/checkOutPage';

const loginData = require("../../logindata/loginData.json");

test.describe("Checkout Tests", () => {

    test.beforeEach("Login as Standard User", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await page.goto('https://www.saucedemo.com/');
        await loginPage.login(loginData.standard_user.username, loginData.standard_user.password);
    });

    test.afterEach("User logs out", async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.logout();
        await expect(page).toHaveURL("https://www.saucedemo.com/");
    });

    test("User completes checkout with multiple products", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);
        const checkout = new CheckOutPage(page);

        await inventory.addProduct("Sauce Labs Backpack");
        await inventory.addProduct("Sauce Labs Bike Light");
        await expect(inventory.cartBtn).toHaveText("2");
        await inventory.cartBtn.click();
        await cart.checkOutBtn.click();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
        await expect(checkout.headerInformation).toBeVisible();
        await checkout.fillInformation("Test", "User", "12345");
        await checkout.continueBtn.click();

        // Verify the order summary before placing the order.
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
        await expect(checkout.headerOverview).toBeVisible();
        await expect(cart.cartItems).toHaveCount(2);
        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");
        await cart.checkDescription("Sauce Labs Bike Light", "$9.99", "1");
        await expect(checkout.itemTotal).toHaveText("Item total: $39.98");
        await expect(checkout.tax).toHaveText("Tax: $3.20");
        await expect(checkout.total).toHaveText("Total: $43.18");

        await checkout.finishBtn.click();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        await expect(checkout.completeHeader).toHaveText("Thank you for your order!");
        await checkout.backHomeBtn.click();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await expect(inventory.cartBtn).toHaveText("");
    });

    test("Verify required checkout information validation", async ({ page }) => {
        const inventory = new InventoryPage(page);
        const cart = new CartPage(page);
        const checkout = new CheckOutPage(page);

        await inventory.addProduct("Sauce Labs Backpack");
        await inventory.cartBtn.click();
        await cart.checkOutBtn.click();
        await expect(checkout.headerInformation).toBeVisible();

        await checkout.continueBtn.click();
        await expect(checkout.errorMessage).toHaveText("Error: First Name is required");
        await checkout.firstNameField.fill("Test");
        await checkout.continueBtn.click();
        await expect(checkout.errorMessage).toHaveText("Error: Last Name is required");
        await checkout.lastNameField.fill("User");
        await checkout.continueBtn.click();
        await expect(checkout.errorMessage).toHaveText("Error: Postal Code is required");
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

        await checkout.zipCodeField.fill("12345");
        await checkout.continueBtn.click();
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
        await expect(checkout.headerOverview).toBeVisible();
    });
});
