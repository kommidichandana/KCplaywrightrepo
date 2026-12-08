
let browser = "chrome";
function checkBrowserVersion(callback)
{
    setTimeout(()=>{callback(browser);},2000);
}
function displayBrowserVersion(version)
{
    console.log("Browser version: "+ version);
}
checkBrowserVersion(displayBrowserVersion);