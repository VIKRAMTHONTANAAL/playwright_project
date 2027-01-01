import {test, expect, Locator} from "@playwright/test"

test("sorted dropdown", async ({page})=>{



await page.goto("https://testautomationpractice.blogspot.com/");

const sorted:Locator=page.locator("select#animals>option");
 
console.log(await sorted.allTextContents());
 const sortedstring:String[]=(await sorted.allTextContents()).map(text=> text.trim());
console.log(sortedstring);

const original:String[]=[...sortedstring];
const sort:String[]=[...sortedstring].sort();

console.log("original list: "+ original);

console.log("sort list: "+sort);

expect(original).toEqual(sort);

await page.waitForTimeout(3000);
})