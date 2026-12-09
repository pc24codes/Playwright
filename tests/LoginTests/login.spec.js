//@ts-check
import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {

    test.beforeEach("Login navigation", async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        // Open the Sauce Demo login page.
        await page.goto('https://www.saucedemo.com/');
        await expect(page).toHaveTitle("Swag Labs");

        // Enter the credentials for the standard demo user.
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');

        // Submit the login form to access the inventory page.
        await page.locator('[data-test="login-button"]').click();

        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    })




    test('Standard User Login', async ({ page }) => {

        // Open the sidebar menu and log out to end the session.



        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();



    });

    // test("Login Locked out user", async ({ page }) => {


    //     await expect(page.locator('[data-test="error"]')).toBeVisible();

    // });

    test('Standard User Login with Trace', async ({ page, context }) => {
        // Open the Sauce Demo login page.

        //tracing start
        //await context.tracing.start({ snapshots: true, screenshots: true, sources: true });

        // Open the sidebar menu and log out to end the session.
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();

        //tracing stop
        // await context.tracing.stop({ path: 'trace.zip' });
    });


})


