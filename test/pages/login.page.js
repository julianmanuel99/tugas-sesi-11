const {Until} = require("selenium-webdriver");
const loginLocators = require("../locators/login.locator");
const assert = require("assert");

class LoginPage {
    constructor(driver) {
        this.driver = driver;
    }
    async openBrowser() {
        await this.driver.get(loginLocators.url);
        await this.driver.wait(async () => {
            const url = await this.driver.getCurrentUrl();
            return url === loginLocators.url;
        }, 3000).catch(() => {
        });
    }

    async inputUsername(username) {
        const usernameInput = await this.driver.findElement(loginLocators.selectors.usernameInput);
        await usernameInput.sendKeys(username);
    }

    async inputPassword(password) {
        const passwordInput = await this.driver.findElement(loginLocators.selectors.passwordInput);
        await passwordInput.sendKeys(password);
    }

    async clickLoginButton() {
        const loginButton = await this.driver.findElement(loginLocators.selectors.loginButton);
        await loginButton.click();
    }

    async isShoppingCartDisplayed() {
        const shoppingCart = await this.driver.findElement(loginLocators.selectors.shoppingCart);
        return shoppingCart.isDisplayed();
    }

    async isTitleProductPageDisplayed() {
        const titleProductPage = await this.driver.findElement(loginLocators.selectors.titleProductPage);
        return titleProductPage.isDisplayed();
    }

    async getTitleProductPage() {
         const titlePage = await this.driver.findElement(loginLocators.selectors.titleProductPage);

         const titleProductPage = await titlePage.getText();

         assert.strictEqual(titleProductPage, "Swag Labs");
    }

    async getErrorMessage() {
         const errorText = await this.driver.findElement(loginLocators.selectors.errorMessage);

         const errorMessage = await errorText.getText();

         assert.strictEqual(errorMessage, "Epic sadface: Username and password do not match any user in this service");
    }
}

module.exports = LoginPage;