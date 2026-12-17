//@ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/login'
import { Login } from '../../pageObjects/newllogin';

const loginData = require("../../logindata/loginData.json")


test.describe('Login Tests', () => {

    test.beforeEach("Login navigation", async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

    })

    test('Standard User Login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage
            .login(
                loginData.standard_user.username,
                loginData.standard_user.password
            )

        //assertions
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await expect(loginPage.mainHeader).toBeVisible();

        //logout
        loginPage.logout();

        //assertion
        await expect(page).toHaveURL("https://www.saucedemo.com/");

    });


    test('locked out user', async ({ page }) => {

        const loginPage = new LoginPage(page);

        loginPage.login(loginData.locked_out_user.username, loginData.locked_out_user.password);

        //assertion
        await expect(loginPage.loginError).toBeVisible();

        await expect(loginPage.loginError).toHaveText("Epic sadface: Sorry, this user has been locked out.");

    });



})


