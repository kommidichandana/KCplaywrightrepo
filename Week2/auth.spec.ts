import {test,expect} from "@playwright/test"

test("learn locators", async ({page}) => {
    await page.goto("https://login.salesforce.com/")

await page.getByRole('link',{name: 'Log In with Username'}).click();
await page.getByRole('textbox',{name : 'Username'}).fill('chandanareddy1109.ef5c5018293a@agentforce.com');
await page.getByRole('button',{name: 'Log In'}).click();
await page.getByRole('textbox',{name: 'Password'}).fill('Vanamala@123');
await page.getByRole('button',{name: 'Log In'}).click();
await page.waitForTimeout(30000);
await page.context().storageState({path : 'Utils/sflogin.json'});
})