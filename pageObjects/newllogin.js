export class Login {
    constructor(page) {
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginBtn = page.locator('#login');
    }
}