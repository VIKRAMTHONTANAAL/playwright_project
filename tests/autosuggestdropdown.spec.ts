import {test, expect, Locator } from "@playwright/test"


test("auto suggest dropdown", async({page})=>{



await page.goto("https://www.flipkart.com");

const xbutton:Locator=page.locator("[role='button']");

await expect(xbutton).toBeVisible();

await xbutton.click();

await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill("mobiles");
await page.waitForTimeout(5000);

const list:Locator=page.locator("ul>li>div>a>div:nth-child(2)");



const str:string[]=await list.allTextContents();

console.log(str);

for(const s of str){
    console.log(s);
}



expect(await list.count()).toBe(8);

for(let i=0;i<await list.count();i++){
    const text:string|null=await list.nth(i).textContent();
     console.log(text);
    if(text==='mobile 5gin Mobiles'){
        await list.nth(i).click();
        break;
    }
  
}

 
//<span>abc</span> innerText() = (prints only the text , text inputted in the field),textContent() = (prints the label)
//<span label=abc>name</span>


await page.waitForTimeout(4000);



})