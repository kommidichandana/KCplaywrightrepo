import {test,expect} from "@playwright/test"
test.use({
    storageState:"Utils/sflogin.json"
})

test("learn locators", async ({page}) => {
    await page.goto("https://orgfarm-b025c443e2-dev-ed.develop.lightning.force.com/lightning/page/home")

await page.getByTitle('App Launcher').click();
await page.getByRole('button',{name:'View All Applications'}).click();
await page.getByRole('link',{name:'Individuals'}).first().click();
await page.getByPlaceholder('Search this list...').fill('dev');
await page.getByPlaceholder('Search this list...').press('Enter');
await page.locator('(//tbody//tr//th//a)[1]').click();
 await page.getByText('Edit', {exact: true}).click();
await page.locator('(//a[@role="combobox"])[1]').click()
await page.locator('//a[@role="option" and @title="Mr."]').click()
await page.getByPlaceholder('First Name').fill('hanvith')
await page.getByRole('button',{name:'Save',exact:true}).click();
await expect  (page.locator('(//span[@class="uiOutputText"])[1]')).toHaveText('Mr.hanvith dev');

})