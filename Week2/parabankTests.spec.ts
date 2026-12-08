import { expect, test } from "@playwright/test";
test ('parabank application test', async({page})=>{

await page.goto('https://parabank.parasoft.com/parabank/index.htm');

await page.getByRole('link',{name:'Forgot login info?'}).click();
await page.getByAltText("ParaBank").click();
page .getByText('Locations').first().click(); 
page.getByRole('link',{name:'Search'}).nth(5).click();
//page.waitForTimeout(30000);
//page.getByRole('button').nth(5).click();
page.getByPlaceholder('Search here').fill('chennai');



})