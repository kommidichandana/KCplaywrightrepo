import { chromium, test, webkit } from "@playwright/test";
test('lunch edge browser and webkit browser',async()=>{
    //edge browser
let edgebrowser = await chromium.launch({headless:false,channel:'msedge'})
let edgecontext = await edgebrowser.newContext();
let edgepage = await edgebrowser.newPage();

await edgepage.goto("https://www.redbus.in/");
console.log("printing title:" ,await edgepage.title());
console.log("url is : ",edgepage.url());


//webkit browser

let webkitbrowser = await webkit.launch({headless:false})
let webkitcontext = await webkitbrowser.newContext();
let webkitpage = await webkitbrowser.newPage();
await webkitpage.goto("https://www.flipkart.com/");
console.log("printing title:" ,await webkitpage.title());
console.log("url is : ", webkitpage.url());



})