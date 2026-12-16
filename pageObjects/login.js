exports.LoginPage = class LoginPage {

    constructor(page) {
        this.page = page;

        //locators
        this.usernameTextBox = page.locator('[data-test="username"]');

        this.passwordTextBox = page.locator('[data-test="password"]');

        this.loginButton = page.locator('[data-test="login-button"]');

        this.mainHeader = page.locator('[data-test="item-4-title-link"]');

        this.menuButton = page.getByRole('button', { name: 'Open Menu' });

        this.logOutButton = page.locator('[data-test="logout-sidebar-link"]');

        this.loginError = page.locator('[data-test="error"]');
    }


    async login(username, password) {
        await this.usernameTextBox.fill(username);
        await this.passwordTextBox.fill(password)
        await this.loginButton.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logOutButton.click();
    }

}