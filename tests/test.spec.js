import { test, expect } from '@playwright/test'
import { Login } from '../pageObjects/newllogin';

import loginData from '../logindata/loginData.json'



for (let i = 0; i < loginData.length; i++) {

    test(`Before tests - ${loginData[i].username} `, async ({ page }) => {
        await page.goto("url");

        const login = new Login(page);

        await login.username.fill(loginData[i].username)

        await login.password.fill(loginData[i].password)
        await login.loginBtn.click();


    })

}

test("Before tests", async ({ page }) => {
    await page.goto("url");

    const login = new Login();

    await login.username.fill(loginData.standard_user.username)
    await login.password.fill(loginData.standard_user.password)
    await login.loginBtn.click();

})



test("Login test 2", async ({ page }) => {

    await page.once("dialog", async (dialog) => {
        await dialog.accept();
    })



    await expect(page).toHaveURL("url");
    await expect(page.locator("#dashboard")).toBeVisible();
})


test("Login test", async ({ page }) => {
    await page.getByLabel("Username").fill("standard_user");
    await page.getByLabel("password").fill("secret_sauce");
    await page.getByRole("button", { text: "Login" }).click();

    await expect(page).toHaveURL("url");

    await page.screenshot({
        path: 'screenshots/login-success.png',
        fullPage: true
    })
})

