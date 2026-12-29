const {By} = require("selenium-webdriver");

const LoginLocators = {
    url: "https://www.saucedemo.com",

    selectors:{
        usernameInput: By.id("user-name"),
        passwordInput: By.id("password"),
        loginButton: By.id("login-button"),
        shoppingCart: By.xpath("//*[@data-test='shopping-cart-link']"),
        errorMessage: By.xpath("//h3[(@data-test='error')]"),
        titleProductPage: By.xpath("//*[(@class='app_logo')]")
    }
}


module.exports = LoginLocators;