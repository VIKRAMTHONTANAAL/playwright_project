import {test,expect,Locator} from "@playwright/test"

test("bootstrapdown", async({page})=>{

await page.goto("https://opensource-demo.orangehrmlive.com/");

await page.locator("[name='username']").fill("Admin");

await page.locator("[name='password']").fill("admin123");

await page.locator("button[type='submit']").click();

const locs:Locator=page.locator("ul>li[class='oxd-main-menu-item-wrapper']");

await locs.nth(1).click();

const employeeinformation:Locator=page.locator("div>h5");
expect(employeeinformation).toBeVisible();





console.log(await employeeinformation.textContent());

const dropdowns:Locator=page.locator("form i");

await dropdowns.nth(2).click();

await page.waitForTimeout(4000);

const list:Locator=page.locator("div[role='listbox'] span");

expect(await list.count()).toBe(28);

console.log(await list.allTextContents());

for(let i=0;i<await list.count();i++){
const text:string=await list.nth(i).innerText();
    if(text==='VP - Client Services'){
        console.log("FOUND YOU!!");
        await list.nth(i).click();

        break;
    }

    console.log(text);
}


await page.waitForTimeout(4000);



})