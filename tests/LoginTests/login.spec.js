//@ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pageObjects/login'

const loginData = require("../../logindata/loginData.json")


test.describe('Login Tests', () => {

    test.beforeEach("Login navigation", async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

    })


    test('Standard User Login', async ({ page }) => {

        const login = new LoginPage(page);


        await login.usernameTextBox.fill(loginData.standard_user.username);
        await login.passwordTextBox.fill(loginData.standard_user.password);
        await login.loginButton.click();

        //alert handling
        try {
            page.once("dialog", async (dialog) => {
                console.log(dialog.message());
                dialog.accept();
            })
        }
        catch (error) {
            console.error("Error handling dialog:", error);
        }

        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        await expect(login.mainHeader).toBeVisible();

        await login.menuButton.click();
        await login.logOutButton.click();

        await expect(page).toHaveURL("https://www.saucedemo.com/");

    });


    test('locked out user', async ({ page, context }) => {

        const login = new LoginPage(page);

        await login.usernameTextBox.fill(loginData.locked_out_user.username);
        await login.passwordTextBox.fill(loginData.locked_out_user.password);
        await login.loginButton.click();

        await expect(login.loginError).toBeVisible();

        await expect(login.loginError).toHaveText("Epic sadface: Sorry, this user has been locked out.");

    });



})


