import {test,expect} from "@playwright/test"

test("learn locators", async ({page}) => {
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
   await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByRole('link',{name:'CRM/SFA'}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    await page.locator('#createLeadForm_companyName').fill('wipro');
    await page.locator('#createLeadForm_firstName').fill('chandana');
    await page.locator('#createLeadForm_lastName').fill('reddy');
    await page.locator('#createLeadForm_personalTitle').fill('Mrs');
    await page.locator("#createLeadForm_generalProfTitle").fill('qa');
    await page.locator("#createLeadForm_annualRevenue").fill('100000');
    await page.locator("#createLeadForm_departmentName").fill('testing');
    await page.locator("#createLeadForm_primaryPhoneNumber").fill('634325676234');
     await page.locator("//input[@class='smallSubmit']").click();

})