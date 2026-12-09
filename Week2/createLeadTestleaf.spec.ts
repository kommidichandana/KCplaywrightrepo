import {test,expect} from "@playwright/test"

test("learn locators", async ({page}) => {
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByRole('textbox',{name:'Username'}).fill('democsr2');
   await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');
    await page.getByRole('button',{name:'Login'}).click();
    await page.getByRole('link',{name:'CRM/SFA'}).click();
    await page.getByRole('link',{name:'Create Lead'}).click();
    //for selection from dropdown
   // await page.locator('#createLeadForm_industryEnumId').selectOption({label:'Distribution'});

   let inddrop = page.locator('#createLeadForm_industryEnumId>option');
   let indcount = await inddrop.count();
   console.log(indcount);

   for (let i = 0;i<indcount;i++)
   {
    let inddropname = await inddrop.nth(i).innerText();
    console.log(inddropname);
   }

})