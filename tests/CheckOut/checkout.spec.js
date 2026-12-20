//@ts-check

import { test, expect } from '@playwright/test'

import { LoginPage } from '../../pageObjects/login'

import { CartPage } from '../../pageObjects/CartPage'

import { InventoryPage } from '../../pageObjects/InventoryPage'

import loginData from "../../logindata/loginData.json";


test.describe("Checkout Tests", async () => {

    test.beforeEach("Login as Standard User", async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login(loginData.standard_user.username, loginData.standard_user.password);
    });
});