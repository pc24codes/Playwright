//@ts-check

import { test, expect } from '@playwright/test';


test("Verify inventory page after login", async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');

    await page.locator("//input[@id='login-button']").click();

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    await expect(page.getByText('Products')).toBeVisible();

})


test("Verify adding Sauce Labs Backpack to the shopping cart", async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');

    await page.locator("//input[@id='login-button']").click();


    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    //assertion

    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');
})


test("Verify removing a product from the cart", async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator("//input[@id='user-name']").fill('standard_user');
    await page.locator("//input[@id='password']").fill('secret_sauce');

    await page.locator("//input[@id='login-button']").click();

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    await expect(page.getByText('Products')).toBeVisible();

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('1');

    //assertion
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    await expect(page.locator('shopping_cart_badge')).toBeHidden();

    await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();

})
