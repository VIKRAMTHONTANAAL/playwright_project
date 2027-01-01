import {test, expect, Locator} from "@playwright/test"


test("multiselect option", async({page})=>{



await page.goto("https://testautomationpractice.blogspot.com/");

const multiselect:Locator=page.locator("select#colors");

await multiselect.selectOption(['Red','Blue','Green']);//select by visible text
await page.waitForTimeout(4000);

await multiselect.selectOption(['yellow','white']);//select by value
await page.waitForTimeout(4000);

await multiselect.selectOption([{label:'Red'},{label:'White'}]);//select by label
await page.waitForTimeout(4000);


await multiselect.selectOption([{index:1},{index:2}]);//select by label

//2)check number of options

const multiselectoptions:Locator=page.locator("select#colors>option");

await expect(multiselectoptions).toHaveCount(7);

//3) check an option in present in the dropdown

const multiselectoptiontext:String[]=(await multiselectoptions.allTextContents()).map(text => text.trim());

console.log(multiselectoptiontext);

expect(multiselectoptiontext).toContain('White');

//4) printing options from the dropdown

for(const i of multiselectoptiontext){
    console.log(i);
}






await page.waitForTimeout(4000);

})