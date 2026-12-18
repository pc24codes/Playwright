//@ts-check

import { test, expect } from '@playwright/test';

import { InventoryPage } from '../../pageObjects/InventoryPage'

import { LoginPage } from '../../pageObjects/login'
import { CartPage } from '../../pageObjects/CartPage';

const loginData = require("../../logindata/loginData.json")

test.describe('Inventory Tests', () => {

    // Start each test logged in as the standard user.
    test.beforeEach("Login to SauceDemo as Standard User", async ({ page }) => {

        const loginPage = new LoginPage(page);

        await page.goto("https://www.saucedemo.com/")

        await loginPage.login(loginData.standard_user.username, loginData.standard_user.password);

    })

    // Log out and confirm the login page is shown.
    test.afterEach("User logsout", async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.logout();

        await expect(page).toHaveURL("https://www.saucedemo.com/")

    })

    test("User adds one products", async ({ page }) => {

        let inventory = new InventoryPage(page);
        let cart = new CartPage(page);

        await inventory.addProduct("Sauce Labs Backpack");

        await expect(page.getByRole('button', { name: "Remove" })).toBeVisible;

        // The cart badge shows the number of added products.
        await expect(inventory.cartBtn).toHaveText("1");

        await inventory.cartBtn.click();

        await expect(cart.cartHeader).toHaveText("Your Cart");

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.removeProduct("Sauce Labs Backpack");

        //other elements check

        await expect(cart.checkOutBtn).toBeEnabled();

        await expect(cart.continueShoppingBtn).toBeEnabled();

    })




    test("User adds all products", async ({ page }) => {

        let inventory = new InventoryPage(page);
        let cart = new CartPage(page);

        await inventory.addProduct("Sauce Labs Backpack");
        await inventory.addProduct("Sauce Labs Bolt T-Shirt");
        await inventory.addProduct("Sauce Labs Bike Light");
        await inventory.addProduct("Sauce Labs Fleece Jacket");
        await inventory.addProduct("Sauce Labs Onesie");
        await inventory.addProduct("Test.allTheThings() T-Shirt (Red)");

        // Each added product should have a Remove button.
        await expect(page.getByRole('button', { name: "Remove" })).toHaveCount(6)

        await expect(inventory.cartBtn).toHaveText("6");

        await inventory.cartBtn.click();

        await expect(cart.cartHeader).toHaveText("Your Cart");

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.removeProduct("Sauce Labs Backpack");

        //other elements check

        await expect(cart.checkOutBtn).toBeEnabled();

        await expect(cart.continueShoppingBtn).toBeEnabled();
    })


})


