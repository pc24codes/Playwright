//@ts-check

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/login';
import { CartPage } from '../../pageObjects/CartPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';

const loginData = require("../../logindata/loginData.json");

test.describe("Cart addition & validation", async () => {

    test.beforeEach("Login as Standard User", async ({ page }) => {

        const loginPage = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/');

        await loginPage.login(loginData.standard_user.username,
            loginData.standard_user.password)
    })

    test.afterEach("user logs out", async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.logout();

        await expect(page).toHaveURL("https://www.saucedemo.com/")

    })

    test("User adds a product to cart validates and deletes product", async ({ page }) => {

        let inventory = new InventoryPage(page);
        let cart = new CartPage(page);

        await inventory.addProduct("Sauce Labs Backpack");

        await expect(inventory.cartBtn).toHaveText("1");

        await inventory.cartBtn.click();

        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

        await expect(cart.cartHeader).toHaveText("Your Cart");

        //other elements check

        await expect(cart.checkOutBtn).toBeEnabled();

        await expect(cart.continueShoppingBtn).toBeEnabled();

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.removeProduct("Sauce Labs Backpack")

    })

    test("Verify multiple products in the cart", async ({ page }) => {

        let inventory = new InventoryPage(page);
        let cart = new CartPage(page);

        await inventory.addProduct("Sauce Labs Backpack");

        await inventory.addProduct("Sauce Labs Bike Light");


        await expect(inventory.cartBtn).toHaveText("2");

        await inventory.cartBtn.click();

        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

        await expect(cart.cartHeader).toHaveText("Your Cart");

        //other elements check

        await expect(cart.checkOutBtn).toBeEnabled();

        await expect(cart.continueShoppingBtn).toBeEnabled();

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.checkDescription("Sauce Labs Bike Light", "$9.99", "1");

        await cart.removeProduct("Sauce Labs Backpack");

        await expect(inventory.cartBtn).toHaveText("1");

        //validate cart items
        await expect(cart.cartItems).toHaveCount(1);

        await expect(cart.cartItems.filter({ hasText: "Sauce Labs Backpack" })).toHaveCount(0);

        await expect(cart.cartItems.filter({ hasText: "Sauce Labs Bike Light" })).toHaveCount(1);

    })

    test("Verify cart persistence after continuing shopping", async ({ page }) => {

        let inventory = new InventoryPage(page);
        let cart = new CartPage(page);

        //add to cart

        await inventory.addProduct("Sauce Labs Backpack");

        await expect(inventory.cartBtn).toHaveText("1");

        await inventory.cartBtn.click();

        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.continueShoppingBtn.click();

        await inventory.checkRemoveBtn("Sauce Labs Backpack");

        await inventory.addProduct("Sauce Labs Bike Light");

        await expect(inventory.cartBtn).toHaveText("2");

        await inventory.cartBtn.click();

        await cart.checkDescription("Sauce Labs Backpack", "$29.99", "1");

        await cart.checkDescription("Sauce Labs Bike Light", "$9.99", "1");

    })

})