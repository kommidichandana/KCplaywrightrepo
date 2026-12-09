import {test,expect} from "@playwright/test"
test.use({
    storageState:"Utils/sflogin.json"
})

test("learn locators", async ({page}) => {
    await page.goto("https://orgfarm-b025c443e2-dev-ed.develop.lightning.force.com/lightning/page/home")

await page.getByTitle('App Launcher').click();
await page.getByRole('button',{name:'View All Applications'}).click();
await page.getByRole('link',{name:'Sales',exact:true}).click();
await page.getByRole('link',{name:'Leads'}).click();
await page.getByRole('button',{name:'New'}).click();
//await page.getByRole('combobox',{name:'Salutation'}).selectOption('Mrs.');
//await page.getByRole('option',{name:'Mrs.', exact:true}).click();
await page.locator('#slds-media.slds-listbox__option.slds-media_center.slds-media_small.slds-listbox__option_plain').nth(4).click();
//await page.getByTitle('Mrs.').click();
await page.getByRole('textbox',{name:'Last Name'}).fill('chandana');
await page.getByRole('textbox',{name:'Company'}).fill('wipro');
await page.getByRole('button',{name:'Save'}).click();
})