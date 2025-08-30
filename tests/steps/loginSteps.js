

const { Given, When, Then, Before, After } = require("@cucumber/cucumber");
const { chromium } = require("@playwright/test");
const { loginTestData } = require("../../testData/testData.js");
const { LoginPage } = require("../../pages/login.js");
const { HomePage } = require("../../pages/home.js");

let browser;
let context;
let page;
let login;
let home;

Before(async function () {
    browser = await chromium.launch();
    context = await browser.newContext();
    page = await context.newPage();
    login = new LoginPage(page);
    home = new HomePage(page);
});


Given('I navigate to the login page', async function () {
    await login.launchUrl(loginTestData.url);
});

When('I enter valid credentials', async function () {
    await login.fillUsername(loginTestData.validCredentials.username);
    await login.fillPassword(loginTestData.validCredentials.password);
});

When('I enter invalid credentials', async function () {
    await login.fillUsername(loginTestData.invalidCredentials.username);
    await login.fillPassword(loginTestData.invalidCredentials.password);
});

When('I enter credentials username as {string} and password as {string}', async function (username, password) {
    await login.fillUsername(username);
    await login.fillPassword(password);
});


When('I click the login button', async function () {
    await login.clickLoginButton();
});

Then('I should be redirected to the home page', async function () {
    await home.validateItemName(loginTestData.expectedItemName);
    await page.close();
});

Then('I should see an error message', async function () {
    await login.validateErrorMessage(loginTestData.expectedErrorMessage);
    await page.close();
});
