import { Given, When, Then ,setDefaultTimeout} from "@cucumber/cucumber";
import { chromium, Page, Browser, expect } from "@playwright/test";


let browser: Browser;
let page: Page;

setDefaultTimeout(60 * 1000); 

Given('User navigates to the application', async function () {
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();
    await page.goto("https://bookcart.azurewebsites.net/");
});

Given('User click on the login link', async function () {
    await page.locator('.mat-mdc-button-persistent-ripple mdc-button__ripple').waitFor({state:'visible'});
    await page.locator('.mat-mdc-button-persistent-ripple mdc-button__ripple').click();
});

Given('User enters the username as {string}', async function (username) {
    await page.locator("input[formcontrolname='username']").type(username);
});

Given('User enter the password as {string}', async function (password) {
    await page.locator("input[formcontrolname='password']").type(password);
});

When('User click on the login button', async function () {
    await page.locator("button[color='primary']").click();
});

Then('login should be success', async function () {
    const text = await page.locator('.mdc-button__label').textContent();
    console.log('username:' + text);
    await browser.close();
});

Then('login should fail', async function () {
    const failure = await page.locator('#mat-mdc-error-12');
    await expect(failure).toBeVisible();
    await browser.close();
});