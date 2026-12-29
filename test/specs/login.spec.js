const { Builder, By } = require("selenium-webdriver");
const assert = require("assert");
const loginPage = require("../pages/login.page");
const screenshotPage = require("../pages/screenshot.page");
const visualRegression = require("../../utilities/visual_regression.helper");

describe("Open Sauce Demo", function () {
    let driver;
    let login;
    let screenshot;
    let visualHelper = new visualRegression();

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
        login = new loginPage(driver);
        screenshot = new screenshotPage(driver);
        visualHelper = new visualRegression();
        await login.openBrowser();
    });

    afterEach(async function() {
        await driver.quit();
    });

    it("Login Success (Positive)", async function () {

        await login.inputUsername("standard_user");
        await login.inputPassword("secret_sauce");
        await login.clickLoginButton();
        await driver.sleep(3000);
        await login.isTitleProductPageDisplayed();
        await login.getTitleProductPage();
        await login.isShoppingCartDisplayed();

        // Take full screenshot
        await screenshot.fullScreenshot("Login Success");

        // Copy screenshot to visual-current
        visualHelper.saveCurrentScreenshot(
            "screenshots/Login Success.png",
            "Login Success.png"
        );

        // Compare with baseline
        const result = await visualHelper.compareImages(
            "Login Success.png"
        );

        console.log(result);

        // If baseline doesn't exist
        if (!result.hasBaseline) {

            visualHelper.saveAsBaseline(
                "Login Success.png"
            );

            console.log(
                "Baseline created: Login Success.png"
            );

        } else {

            assert.strictEqual(
                result.match,
                true,
                result.message
            );

        }

    });

    it("Login Failed - Wrong Password (Negative)", async function () {

        await login.inputUsername("standard_user");
        await login.inputPassword("pass123");
        await login.clickLoginButton();
        await driver.sleep(3000);
        await login.getErrorMessage();

        // Take full screenshot
        await screenshot.fullScreenshot("Login Failed");

        // Copy screenshot to visual-current
        visualHelper.saveCurrentScreenshot(
            "screenshots/Login Failed.png",
            "Login Failed.png"
        );

        // Compare with baseline
        const result = await visualHelper.compareImages(
            "Login Failed.png"
        );

        console.log(result);

        // If baseline doesn't exist
        if (!result.hasBaseline) {

            visualHelper.saveAsBaseline(
                "Login Failed.png"
            );

            console.log(
                "Baseline created: Login Failed.png"
            );

        } else {

            assert.strictEqual(
                result.match,
                true,
                result.message
            );

        }
    });
});