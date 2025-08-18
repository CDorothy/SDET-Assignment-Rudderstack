exports.loginPage =
class loginPage {

    constructor(page) {
        this.page = page;
        this.username = '#text-input-email';
        this.password = '#text-input-password';
        this.loginBtn = '//span[text()="Log in"]';
        this.skipTwoFactor = '//a[text()="I\'ll do this later"]';
        this.goToDashboard = '//span[text()="Go to dashboard"]';
        this.closeBtn = '//button[@title="Close"]';
        this.landingPage = '//h3';
    }

    async goToRudderstack(url) {
        await this.page.goto(url);
    }

    async login(username, password) {
        await this.page.locator(this.username).fill(username);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.loginBtn).click();
        await this.page.locator(this.skipTwoFactor).click();
        await this.page.locator(this.goToDashboard).click();
        await this.page.locator(this.closeBtn).click();
    }
}